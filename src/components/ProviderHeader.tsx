import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
    Command,
    Activity,
    Box,
    Server,
    DollarSign,
    Settings,
    User,
    Shield,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

export default function ProviderHeader() {
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    return (
        <div className="bg-black text-gray-300">
            <header className="border-b border-white/10 flex items-center justify-between px-4 md:px-6 h-16">
                {/* Logo */}
                <NavLink to={'/'} className="flex items-center space-x-4 ">
                    <Command className="h-6 w-6 text-white" />
                    <span className="text-lg font-semibold text-white">
                        API HUB
                    </span>
                </NavLink>

                {/* Navigation Menu */}
                <nav className="hidden md:flex items-center space-x-6">
                    <Button
                        variant="ghost"
                        onClick={() => navigate('/provider/overview')}
                        className={`text-[#888888] hover:bg-[#ffffff26] hover:text-white ${
                            isActive('/provider/overview')
                                ? 'text-white'
                                : 'text-[#888888]'
                        }`}
                    >
                        <Activity className="h-4 w-4 mr-2" />
                        Overview
                    </Button>
                    <Button
                        variant="ghost"
                        onClick={() => navigate('/provider/apis')}
                        className={`text-[#888888] hover:bg-[#ffffff26] hover:text-white ${
                            isActive('/provider/apis')
                                ? 'text-white'
                                : 'text-[#888888]'
                        }`}
                    >
                        <Box className="h-4 w-4 mr-2" />
                        APIs
                    </Button>
                    <Button
                        variant="ghost"
                        onClick={() => navigate('/provider/demo-nodes')}
                        className={`text-[#888888] hover:bg-[#ffffff26] hover:text-white ${
                            isActive('/provider/demo-nodes')
                                ? 'text-white'
                                : 'text-[#888888]'
                        }`}
                    >
                        <Server className="h-4 w-4 mr-2" />
                        Demo Nodes
                    </Button>
                    <Button
                        variant="ghost"
                        onClick={() => navigate('/provider/revenue')}
                        className={`text-[#888888] hover:bg-[#ffffff26] hover:text-white ${
                            isActive('/provider/revenue')
                                ? 'text-white'
                                : 'text-[#888888]'
                        }`}
                    >
                        <DollarSign className="h-4 w-4 mr-2" />
                        Revenue
                    </Button>
                    <Button
                        variant="ghost"
                        onClick={() => navigate('/settings')}
                        className={`text-[#888888] hover:bg-[#ffffff26] hover:text-white ${
                            isActive('/provider/settings')
                                ? 'text-white'
                                : 'text-[#888888]'
                        }`}
                    >
                        <Settings className="h-4 w-4 mr-2" />
                        Settings
                    </Button>
                </nav>

                {/* Dropdown Menu */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button className="relative h-10 w-10 rounded-full">
                            <Avatar className="h-10 w-10 border border-white/20">
                                <AvatarImage
                                    src="/placeholder.svg"
                                    alt="User"
                                />
                                <AvatarFallback className="bg-white/5 text-white">
                                    U
                                </AvatarFallback>
                            </Avatar>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        align="end"
                        className="w-56 bg-black border border-white/20 text-gray-300 py-2"
                    >
                        <DropdownMenuLabel className="px-4 py-2">
                            My Account
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator className="bg-white/10" />
                        <DropdownMenuItem className="transition-colors hover:text-white px-4 py-2">
                            <User className="h-4 w-4 mr-2" />
                            Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem className="transition-colors hover:text-white px-4 py-2">
                            <DollarSign className="h-4 w-4 mr-2" />
                            Revenue Dashboard
                        </DropdownMenuItem>
                        <DropdownMenuItem className="transition-colors hover:text-white px-4 py-2">
                            <Shield className="h-4 w-4 mr-2" />
                            Security Checks
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="bg-white/10" />
                        <DropdownMenuItem className="transition-colors hover:text-white px-4 py-2">
                            Log out
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </header>
        </div>
    );
}

// import { useState } from 'react';

// import {
//     Github,
//     Package,
//     BarChart3,
//     Settings,
//     PlusCircle,
//     ChevronDown,
//     Server,
//     Shield,
//     DollarSign,
//     Menu,
//     X,
//     User,
// } from 'lucide-react';

// import { Button } from '@/components/ui/button';
// import {
//     DropdownMenu,
//     DropdownMenuContent,
//     DropdownMenuItem,
//     DropdownMenuLabel,
//     DropdownMenuSeparator,
//     DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu';
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
// import { useLocation, Link } from 'react-router-dom';

// export function ProviderHeader() {
//     const location = useLocation();
//     const pathname = location.pathname;
//     const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//     const navItems = [
//         {
//             name: 'Dashboard',
//             href: '/provider',
//             icon: <BarChart3 className="h-4 w-4 mr-2" />,
//         },
//         {
//             name: 'APIs',
//             href: '/provider/apis',
//             icon: <Package className="h-4 w-4 mr-2" />,
//         },
//         {
//             name: 'Deployments',
//             href: '/provider/deployments',
//             icon: <Server className="h-4 w-4 mr-2" />,
//         },
//         {
//             name: 'Revenue',
//             href: '/provider/revenue',
//             icon: <DollarSign className="h-4 w-4 mr-2" />,
//         },
//         {
//             name: 'Settings',
//             href: '/provider/settings',
//             icon: <Settings className="h-4 w-4 mr-2" />,
//         },
//     ];

//     return (
//         <nav className="border-b border-white/10 bg-black">
//             <div className="max-w-screen-2xl mx-auto px-4">
//                 <div className="flex h-16 items-center justify-between">
//                     {/* Logo and desktop navigation */}
//                     <div className="flex items-center">
//                         <Link to="/provider" className="flex items-center mr-8">
//                             <svg
//                                 viewBox="0 0 76 65"
//                                 className="h-7 w-7 text-white"
//                                 fill="currentColor"
//                             >
//                                 <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
//                             </svg>
//                             <span className="ml-2 text-lg font-semibold">
//                                 APIHub
//                             </span>
//                         </Link>

//                         <div className="hidden md:flex space-x-1">
//                             {navItems.map((item) => {
//                                 const isActive =
//                                     pathname === item.href ||
//                                     pathname?.startsWith(`${item.href}/`);
//                                 return (
//                                     <Link
//                                         key={item.href}
//                                         to={item.href}
//                                         className={`flex items-center px-3 py-2 text-sm rounded-md transition-colors ${
//                                             isActive
//                                                 ? 'bg-white/10 text-white'
//                                                 : 'text-white/70 hover:text-white hover:bg-white/5'
//                                         }`}
//                                     >
//                                         {item.icon}
//                                         {item.name}
//                                     </Link>
//                                 );
//                             })}
//                         </div>
//                     </div>

//                     {/* Right side actions */}
//                     <div className="flex items-center space-x-4">
//                         {/* Create New Button */}
//                         <DropdownMenu>
//                             <DropdownMenuTrigger asChild>
//                                 <Button
//                                     variant="outline"
//                                     className="hidden md:flex border-white/20 text-white hover:bg-white/10"
//                                 >
//                                     <PlusCircle className="h-4 w-4 mr-2" />
//                                     Create New
//                                     <ChevronDown className="h-4 w-4 ml-2" />
//                                 </Button>
//                             </DropdownMenuTrigger>
//                             <DropdownMenuContent
//                                 align="end"
//                                 className="w-56 bg-black border border-white/20 text-white"
//                             >
//                                 <DropdownMenuLabel>
//                                     Create New
//                                 </DropdownMenuLabel>
//                                 <DropdownMenuSeparator className="bg-white/10" />
//                                 <DropdownMenuItem className="focus:bg-white/10">
//                                     <Package className="h-4 w-4 mr-2" />
//                                     <span>New API Service</span>
//                                 </DropdownMenuItem>
//                                 <DropdownMenuItem className="focus:bg-white/10">
//                                     <Github className="h-4 w-4 mr-2" />
//                                     <span>Import from GitHub</span>
//                                 </DropdownMenuItem>
//                                 <DropdownMenuItem className="focus:bg-white/10">
//                                     <Server className="h-4 w-4 mr-2" />
//                                     <span>Rent Demo Node</span>
//                                 </DropdownMenuItem>
//                             </DropdownMenuContent>
//                         </DropdownMenu>

//                         {/* GitHub Integration Button */}
//                         <Button
//                             variant="outline"
//                             className="hidden md:flex border-white/20 text-white hover:bg-white/10"
//                         >
//                             <Github className="h-4 w-4 mr-2" />
//                             Import Repository
//                         </Button>

//                         {/* User Menu */}
//                         <DropdownMenu>
//                             <DropdownMenuTrigger asChild>
//                                 <Button
//                                     variant="ghost"
//                                     className="relative h-8 w-8 rounded-full"
//                                 >
//                                     <Avatar className="h-8 w-8 border border-white/20">
//                                         <AvatarImage
//                                             src="/placeholder.svg?height=32&width=32"
//                                             alt="User"
//                                         />
//                                         <AvatarFallback className="bg-white/5 text-white">
//                                             U
//                                         </AvatarFallback>
//                                     </Avatar>
//                                 </Button>
//                             </DropdownMenuTrigger>
//                             <DropdownMenuContent
//                                 align="end"
//                                 className="w-56 bg-black border border-white/20 text-white"
//                             >
//                                 <DropdownMenuLabel>
//                                     My Account
//                                 </DropdownMenuLabel>
//                                 <DropdownMenuSeparator className="bg-white/10" />
//                                 <DropdownMenuItem className="focus:bg-white/10">
//                                     <User className="h-4 w-4 mr-2" />
//                                     <span>Profile</span>
//                                 </DropdownMenuItem>
//                                 <DropdownMenuItem className="focus:bg-white/10">
//                                     <DollarSign className="h-4 w-4 mr-2" />
//                                     <span>Revenue Dashboard</span>
//                                 </DropdownMenuItem>
//                                 <DropdownMenuItem className="focus:bg-white/10">
//                                     <Shield className="h-4 w-4 mr-2" />
//                                     <span>Security Checks</span>
//                                 </DropdownMenuItem>
//                                 <DropdownMenuSeparator className="bg-white/10" />
//                                 <DropdownMenuItem className="focus:bg-white/10">
//                                     Log out
//                                 </DropdownMenuItem>
//                             </DropdownMenuContent>
//                         </DropdownMenu>

//                         {/* Mobile menu button */}
//                         <Button
//                             variant="ghost"
//                             size="icon"
//                             className="md:hidden"
//                             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//                         >
//                             {mobileMenuOpen ? (
//                                 <X className="h-6 w-6 text-white" />
//                             ) : (
//                                 <Menu className="h-6 w-6 text-white" />
//                             )}
//                         </Button>
//                     </div>
//                 </div>
//             </div>

//             {/* Mobile menu */}
//             {mobileMenuOpen && (
//                 <div className="md:hidden bg-black border-t border-white/10">
//                     <div className="space-y-1 px-4 py-3">
//                         {navItems.map((item) => {
//                             const isActive =
//                                 pathname === item.href ||
//                                 pathname?.startsWith(`${item.href}/`);
//                             return (
//                                 <Link
//                                     key={item.href}
//                                     to={item.href}
//                                     className={`flex items-center px-3 py-2 text-sm rounded-md transition-colors ${
//                                         isActive
//                                             ? 'bg-white/10 text-white'
//                                             : 'text-white/70 hover:text-white hover:bg-white/5'
//                                     }`}
//                                     onClick={() => setMobileMenuOpen(false)}
//                                 >
//                                     {item.icon}
//                                     {item.name}
//                                 </Link>
//                             );
//                         })}
//                         <div className="pt-2 pb-1">
//                             <div className="border-t border-white/10 my-2"></div>
//                             <p className="px-3 text-xs font-medium text-white/40 uppercase">
//                                 Actions
//                             </p>
//                         </div>
//                         <Link
//                             to="/provider/new-api"
//                             className="flex items-center px-3 py-2 text-sm rounded-md text-white/70 hover:text-white hover:bg-white/5"
//                             onClick={() => setMobileMenuOpen(false)}
//                         >
//                             <Package className="h-4 w-4 mr-2" />
//                             New API Service
//                         </Link>
//                         <Link
//                             to="/provider/import-github"
//                             className="flex items-center px-3 py-2 text-sm rounded-md text-white/70 hover:text-white hover:bg-white/5"
//                             onClick={() => setMobileMenuOpen(false)}
//                         >
//                             <Github className="h-4 w-4 mr-2" />
//                             Import from GitHub
//                         </Link>
//                         <Link
//                             to="/provider/demo-node"
//                             className="flex items-center px-3 py-2 text-sm rounded-md text-white/70 hover:text-white hover:bg-white/5"
//                             onClick={() => setMobileMenuOpen(false)}
//                         >
//                             <Server className="h-4 w-4 mr-2" />
//                             Rent Demo Node
//                         </Link>
//                     </div>
//                 </div>
//             )}
//         </nav>
//     );
// }
