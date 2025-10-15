import type { NodeTierSchemaType } from "@/validation/nodetierSchema"

// Types for validation results
export interface ValidationError {
  tierId: string
  tierName: string
  field: string
  message: string
  severity: "error" | "warning"
}

export interface ValidationResult {
  valid: boolean
  errors: ValidationError[]
  resourceUtilization: {
    totalCpu: number
    totalMemory: number
    cpuCapacity: number
    memoryCapacity: number
    cpuUtilizationPercent: number
    memoryUtilizationPercent: number
  }
}

// Constants
const VPS_CPU_CAPACITY = 8 // cores
const VPS_MEMORY_CAPACITY = 16 // GiB

// Simplified validation utility for form inputs

// Helper functions to parse Kubernetes resource values
export function parseCpuValue(cpuStr: string): number {
  if (!cpuStr) return 0
  if (cpuStr.endsWith("m")) {
    return Number.parseInt(cpuStr.slice(0, -1)) / 1000
  }
  return Number.parseFloat(cpuStr)
}

export function parseMemoryValue(memStr: string): number {
  if (!memStr) return 0
  if (memStr.endsWith("Mi")) {
    return Number.parseInt(memStr.slice(0, -2)) / 1024
  }
  if (memStr.endsWith("Gi")) {
    return Number.parseFloat(memStr.slice(0, -2))
  }
  if (memStr.endsWith("Ki")) {
    return Number.parseInt(memStr.slice(0, -2)) / (1024 * 1024)
  }
  // Assume bytes if no unit
  return Number.parseInt(memStr) / (1024 * 1024 * 1024)
}

// Validate CPU format
export function validateCpuFormat(value: string): boolean {
  return !!value.match(/^\d+m$|^\d+(\.\d+)?$/)
}

// Validate memory format
export function validateMemoryFormat(value: string): boolean {
  return !!value.match(/^\d+[KMG]i$|^\d+$/)
}

// Validate resource relationship (limit >= request)
export function validateResourceRelationship(request: string, limit: string, type: "cpu" | "memory"): boolean {
  if (type === "cpu") {
    return parseCpuValue(limit) >= parseCpuValue(request)
  } else {
    return parseMemoryValue(limit) >= parseMemoryValue(request)
  }
}

// Validate maxPod
export function validateMaxPod(value: number | string): boolean {
  // Handle string values
  if (typeof value === "string") {
    // Try to parse as integer
    const parsedValue = Number.parseInt(value, 10)
    return !isNaN(parsedValue) && parsedValue > 0
  }

  // Handle number values
  return Number.isInteger(value) && value > 0
}

// Validate price
export function validatePrice(value: number): boolean {
  return !isNaN(value) && value >= 0
}

// Calculate resource score for a tier
export function calculateResourceScore(tier: NodeTierSchemaType): number {
  const cpuCores = parseCpuValue(tier.limitsCpu)
  const memoryGiB = parseMemoryValue(tier.limitsMemory)

  // Handle maxPod which could be string or number
  let maxPodValue: number
  if (typeof tier.maxPod === "string") {
    maxPodValue = Number.parseInt(tier.maxPod, 10)
    if (isNaN(maxPodValue)) maxPodValue = 0
  } else {
    maxPodValue = tier.maxPod || 0
  }

  const podScore = maxPodValue * 0.1

  return cpuCores + memoryGiB + podScore
}

// Get monthly price from a tier
function getMonthlyPrice(tier: NodeTierSchemaType): number {
  const monthlyPrice = tier.prices.find((p) => p.interval === "Monthly")
  return monthlyPrice ? monthlyPrice.amount : 0
}

// Validate a single tier's structure and values
function validateTierStructure(tier: NodeTierSchemaType): ValidationError[] {
  const errors: ValidationError[] = []

  // Check CPU values
  if (!validateCpuFormat(tier.requestsCpu)) {
    errors.push({
      tierId: tier.id,
      tierName: tier.name,
      field: "requestsCpu",
      message: `Invalid CPU request format: ${tier.requestsCpu}. Must be like "500m" or "1".`,
      severity: "error",
    })
  }

  if (!validateCpuFormat(tier.limitsCpu)) {
    errors.push({
      tierId: tier.id,
      tierName: tier.name,
      field: "limitsCpu",
      message: `Invalid CPU limit format: ${tier.limitsCpu}. Must be like "500m" or "1".`,
      severity: "error",
    })
  }

  // Check memory values
  if (!validateMemoryFormat(tier.requestsMemory)) {
    errors.push({
      tierId: tier.id,
      tierName: tier.name,
      field: "requestsMemory",
      message: `Invalid memory request format: ${tier.requestsMemory}. Must be like "512Mi" or "2Gi".`,
      severity: "error",
    })
  }

  if (!validateMemoryFormat(tier.limitsMemory)) {
    errors.push({
      tierId: tier.id,
      tierName: tier.name,
      field: "limitsMemory",
      message: `Invalid memory limit format: ${tier.limitsMemory}. Must be like "512Mi" or "2Gi".`,
      severity: "error",
    })
  }

  // Check maxPod - handle both string and number types
  let maxPodValue: number
  if (typeof tier.maxPod === "string") {
    maxPodValue = Number.parseInt(tier.maxPod, 10)
  } else {
    maxPodValue = tier.maxPod
  }

  if (!validateMaxPod(maxPodValue)) {
    errors.push({
      tierId: tier.id,
      tierName: tier.name,
      field: "maxPod",
      message: `Invalid maxPod value: ${tier.maxPod}. Must be a positive integer.`,
      severity: "error",
    })
  }

  // Check prices
  const intervals = ["Monthly", "Quarterly", "Annual"]
  const missingIntervals = intervals.filter((interval) => !tier.prices.some((price) => price.interval === interval))

  if (missingIntervals.length > 0) {
    errors.push({
      tierId: tier.id,
      tierName: tier.name,
      field: "prices",
      message: `Missing price intervals: ${missingIntervals.join(", ")}.`,
      severity: "error",
    })
  }

  tier.prices.forEach((price) => {
    if (typeof price.amount !== "number" || price.amount < 0 || !validatePrice(price.amount)) {
      errors.push({
        tierId: tier.id,
        tierName: tier.name,
        field: `prices.${price.interval}`,
        message: `Invalid price amount for ${price.interval}: ${price.amount}. Must be a non-negative number.`,
        severity: "error",
      })
    }
  })

  // Check resource relationships
  if (!validateResourceRelationship(tier.requestsCpu, tier.limitsCpu, "cpu")) {
    errors.push({
      tierId: tier.id,
      tierName: tier.name,
      field: "cpu",
      message: `CPU limit (${tier.limitsCpu}) is less than request (${tier.requestsCpu}).`,
      severity: "error",
    })
  }

  if (!validateResourceRelationship(tier.requestsMemory, tier.limitsMemory, "memory")) {
    errors.push({
      tierId: tier.id,
      tierName: tier.name,
      field: "memory",
      message: `Memory limit (${tier.limitsMemory}) is less than request (${tier.requestsMemory}).`,
      severity: "error",
    })
  }

  return errors
}

// Validate tier progression within a group
function validateTierProgression(tiers: NodeTierSchemaType[]): ValidationError[] {
  const errors: ValidationError[] = []

  // Sort tiers by tierValue
  const sortedTiers = [...tiers].sort((a, b) => a.tierValue - b.tierValue)

  // Check progression
  for (let i = 1; i < sortedTiers.length; i++) {
    const prevTier = sortedTiers[i - 1]
    const currentTier = sortedTiers[i]

    // Check CPU limits
    const prevCpuLimit = parseCpuValue(prevTier.limitsCpu)
    const currentCpuLimit = parseCpuValue(currentTier.limitsCpu)

    if (currentCpuLimit < prevCpuLimit) {
      errors.push({
        tierId: currentTier.id,
        tierName: currentTier.name,
        field: "limitsCpu",
        message: `CPU limit (${currentTier.limitsCpu}) is less than the previous tier ${prevTier.name} (${prevTier.limitsCpu}).`,
        severity: "warning",
      })
    }

    // Check memory limits
    const prevMemLimit = parseMemoryValue(prevTier.limitsMemory)
    const currentMemLimit = parseMemoryValue(currentTier.limitsMemory)

    if (currentMemLimit < prevMemLimit) {
      errors.push({
        tierId: currentTier.id,
        tierName: currentTier.name,
        field: "limitsMemory",
        message: `Memory limit (${currentTier.limitsMemory}) is less than the previous tier ${prevTier.name} (${prevTier.limitsMemory}).`,
        severity: "warning",
      })
    }

    // Check maxPod - handle both string and number types
    let prevMaxPod: number
    let currentMaxPod: number

    if (typeof prevTier.maxPod === "string") {
      prevMaxPod = Number.parseInt(prevTier.maxPod, 10)
      if (isNaN(prevMaxPod)) prevMaxPod = 0
    } else {
      prevMaxPod = prevTier.maxPod || 0
    }

    if (typeof currentTier.maxPod === "string") {
      currentMaxPod = Number.parseInt(currentTier.maxPod, 10)
      if (isNaN(currentMaxPod)) currentMaxPod = 0
    } else {
      currentMaxPod = currentTier.maxPod || 0
    }

    if (currentMaxPod < prevMaxPod) {
      errors.push({
        tierId: currentTier.id,
        tierName: currentTier.name,
        field: "maxPod",
        message: `Max pods (${currentTier.maxPod}) is less than the previous tier ${prevTier.name} (${prevTier.maxPod}).`,
        severity: "warning",
      })
    }

    // Check price progression
    const prevMonthlyPrice = getMonthlyPrice(prevTier)
    const currentMonthlyPrice = getMonthlyPrice(currentTier)

    if (currentMonthlyPrice < prevMonthlyPrice) {
      errors.push({
        tierId: currentTier.id,
        tierName: currentTier.name,
        field: "prices.Monthly",
        message: `Monthly price ($${currentMonthlyPrice / 1000}) is less than the previous tier ${prevTier.name} ($${prevMonthlyPrice / 1000}).`,
        severity: "warning",
      })
    }

    // Check price-to-resource ratio
    const prevResourceScore = calculateResourceScore(prevTier)
    const currentResourceScore = calculateResourceScore(currentTier)

    const prevPricePerUnit = prevMonthlyPrice / prevResourceScore
    const currentPricePerUnit = currentMonthlyPrice / currentResourceScore

    // If price per unit increases by more than 30%, flag it
    if (currentPricePerUnit > prevPricePerUnit * 1.3) {
      errors.push({
        tierId: currentTier.id,
        tierName: currentTier.name,
        field: "pricing",
        message: `Price increase is disproportionate to resource increase. Previous tier: $${(prevPricePerUnit / 1000).toFixed(2)}/unit, Current tier: $${(currentPricePerUnit / 1000).toFixed(2)}/unit.`,
        severity: "warning",
      })
    }
  }

  return errors
}

// Calculate total resource utilization
function calculateResourceUtilization(tiers: NodeTierSchemaType[]): {
  totalCpu: number
  totalMemory: number
  cpuCapacity: number
  memoryCapacity: number
  cpuUtilizationPercent: number
  memoryUtilizationPercent: number
} {
  let totalCpu = 0
  let totalMemory = 0

  tiers.forEach((tier) => {
    const cpuLimit = parseCpuValue(tier.limitsCpu)
    const memLimit = parseMemoryValue(tier.limitsMemory)

    // Handle maxPod which could be string or number
    let maxPod: number
    if (typeof tier.maxPod === "string") {
      maxPod = Number.parseInt(tier.maxPod, 10)
      if (isNaN(maxPod)) maxPod = 0
    } else {
      maxPod = tier.maxPod || 0
    }

    totalCpu += cpuLimit * maxPod
    totalMemory += memLimit * maxPod
  })

  return {
    totalCpu,
    totalMemory,
    cpuCapacity: VPS_CPU_CAPACITY,
    memoryCapacity: VPS_MEMORY_CAPACITY,
    cpuUtilizationPercent: (totalCpu / VPS_CPU_CAPACITY) * 100,
    memoryUtilizationPercent: (totalMemory / VPS_MEMORY_CAPACITY) * 100,
  }
}

// Check if resource utilization exceeds capacity
function validateResourceCapacity(tiers: NodeTierSchemaType[]): ValidationError[] {
  const errors: ValidationError[] = []
  const utilization = calculateResourceUtilization(tiers)

  if (utilization.totalCpu > VPS_CPU_CAPACITY) {
    // Find the tiers with the highest CPU allocation
    const tiersByCpuUsage = [...tiers].sort((a, b) => {
      // Handle maxPod which could be string or number for both tiers
      let aMaxPod: number
      let bMaxPod: number

      if (typeof a.maxPod === "string") {
        aMaxPod = Number.parseInt(a.maxPod, 10)
        if (isNaN(aMaxPod)) aMaxPod = 0
      } else {
        aMaxPod = a.maxPod || 0
      }

      if (typeof b.maxPod === "string") {
        bMaxPod = Number.parseInt(b.maxPod, 10)
        if (isNaN(bMaxPod)) bMaxPod = 0
      } else {
        bMaxPod = b.maxPod || 0
      }

      const aCpu = parseCpuValue(a.limitsCpu) * aMaxPod
      const bCpu = parseCpuValue(b.limitsCpu) * bMaxPod

      return bCpu - aCpu
    })

    const highestCpuTier = tiersByCpuUsage[0]

    errors.push({
      tierId: "global",
      tierName: "All Tiers",
      field: "cpu",
      message: `Total CPU allocation (${utilization.totalCpu.toFixed(2)} cores) exceeds VPS capacity (${VPS_CPU_CAPACITY} cores). Consider reducing CPU limits or maxPod for tier "${highestCpuTier.name}".`,
      severity: "error",
    })
  }

  if (utilization.totalMemory > VPS_MEMORY_CAPACITY) {
    // Find the tiers with the highest memory allocation
    const tiersByMemUsage = [...tiers].sort((a, b) => {
      // Handle maxPod which could be string or number for both tiers
      let aMaxPod: number
      let bMaxPod: number

      if (typeof a.maxPod === "string") {
        aMaxPod = Number.parseInt(a.maxPod, 10)
        if (isNaN(aMaxPod)) aMaxPod = 0
      } else {
        aMaxPod = a.maxPod || 0
      }

      if (typeof b.maxPod === "string") {
        bMaxPod = Number.parseInt(b.maxPod, 10)
        if (isNaN(bMaxPod)) bMaxPod = 0
      } else {
        bMaxPod = b.maxPod || 0
      }

      const aMem = parseMemoryValue(a.limitsMemory) * aMaxPod
      const bMem = parseMemoryValue(b.limitsMemory) * bMaxPod

      return bMem - aMem
    })

    const highestMemTier = tiersByMemUsage[0]

    errors.push({
      tierId: "global",
      tierName: "All Tiers",
      field: "memory",
      message: `Total memory allocation (${utilization.totalMemory.toFixed(2)} GiB) exceeds VPS capacity (${VPS_MEMORY_CAPACITY} GiB). Consider reducing memory limits or maxPod for tier "${highestMemTier.name}".`,
      severity: "error",
    })
  }

  // Add warnings if utilization is close to capacity
  if (utilization.cpuUtilizationPercent > 80 && utilization.cpuUtilizationPercent <= 100) {
    errors.push({
      tierId: "global",
      tierName: "All Tiers",
      field: "cpu",
      message: `CPU utilization is at ${utilization.cpuUtilizationPercent.toFixed(1)}% of capacity. Consider planning for additional resources.`,
      severity: "warning",
    })
  }

  if (utilization.memoryUtilizationPercent > 80 && utilization.memoryUtilizationPercent <= 100) {
    errors.push({
      tierId: "global",
      tierName: "All Tiers",
      field: "memory",
      message: `Memory utilization is at ${utilization.memoryUtilizationPercent.toFixed(1)}% of capacity. Consider planning for additional resources.`,
      severity: "warning",
    })
  }

  return errors
}

// Main validation function
export function validateTiers(tiers: NodeTierSchemaType[]): ValidationResult {
  let allErrors: ValidationError[] = []

  // 1. Validate each tier's structure
  tiers.forEach((tier) => {
    const tierErrors = validateTierStructure(tier)
    allErrors = [...allErrors, ...tierErrors]
  })

  // 2. Validate tier progression within groups
  const standardTiers = tiers.filter((tier) => !tier.forProvider)
  const providerTiers = tiers.filter((tier) => tier.forProvider)

  const standardProgressionErrors = validateTierProgression(standardTiers)
  const providerProgressionErrors = validateTierProgression(providerTiers)

  allErrors = [...allErrors, ...standardProgressionErrors, ...providerProgressionErrors]

  // 3. Validate global resource constraints
  const capacityErrors = validateResourceCapacity(tiers)
  allErrors = [...allErrors, ...capacityErrors]

  // Calculate resource utilization
  const resourceUtilization = calculateResourceUtilization(tiers)

  return {
    valid: allErrors.filter((e) => e.severity === "error").length === 0,
    errors: allErrors,
    resourceUtilization,
  }
}
