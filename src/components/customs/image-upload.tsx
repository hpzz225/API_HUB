import type React from 'react';
import { useState, useEffect } from 'react'; // Thêm useEffect
import { Input } from '@/components/ui/input';
import { Loader2, AlertCircle, Upload, X, ImageIcon } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';

interface ImageUploadProps {
    onImageUploaded: (url: string) => void;
    disabled?: boolean;
    folder?: string;
    initialImage?: string;
}

export function ImageUpload({
    onImageUploaded,
    disabled,
    folder = 'sample/logo',
    initialImage = '',
}: ImageUploadProps) {
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(
        initialImage || null
    );
    const [fileName, setFileName] = useState<string | null>(null);

    useEffect(() => {
        setPreviewUrl(initialImage || null);
        setFileName(initialImage ? 'Uploaded image' : null);

        const fileInput = document.getElementById(
            'image-upload'
        ) as HTMLInputElement;
        if (fileInput) {
            fileInput.value = '';
        }
    }, [initialImage]);

    const handleFileChange = async (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = event.target.files?.[0];

        if (!file) {
            setError('No file selected. Please choose an image.');
            return;
        }

        if (file.size === 0) {
            setError('Selected file is empty. Please choose a valid image.');
            return;
        }

        const validTypes = ['image/png', 'image/jpeg', 'image/gif'];
        if (!validTypes.includes(file.type)) {
            setError('Please upload a PNG, JPEG, or GIF image.');
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError('Image size must be less than 5MB.');
            return;
        }

        setFileName(file.name);
        setError(null);
        setUploading(true);

        const formData = new FormData();
        formData.append('file', file);
        formData.append(
            'upload_preset',
            import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'my_preset_upload'
        );
        formData.append('folder', folder);

        try {
            const response = await fetch(
                `https://api.cloudinary.com/v1_1/${
                    import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'di4t8gqbb'
                }/image/upload`,
                {
                    method: 'POST',
                    body: formData,
                }
            );

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(
                    'Upload failed: ' +
                        (errorData.error?.message || response.statusText)
                );
            }

            const data = await response.json();
            const downloadUrl = data.secure_url;

            setPreviewUrl(downloadUrl);
            setFileName(file.name);
            onImageUploaded(downloadUrl);
        } catch (err) {
            const errorMessage =
                err instanceof Error
                    ? err.message
                    : 'Failed to upload image. Please try again.';
            setError(errorMessage);
        } finally {
            setUploading(false);
        }
    };

    const handleRemoveImage = () => {
        setPreviewUrl(null);
        setFileName(null);
        onImageUploaded('');
        const fileInput = document.getElementById(
            'image-upload'
        ) as HTMLInputElement;
        if (fileInput) {
            fileInput.value = '';
        }
    };

    return (
        <div className="space-y-4">
            {previewUrl ? (
                <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20 overflow-hidden rounded-md border bg-muted">
                        <img
                            src={previewUrl || '/placeholder.svg'}
                            alt="Uploaded image preview"
                            className="h-full w-full object-cover"
                            onError={(e) => {
                                e.currentTarget.src = '/placeholder.svg'; // Hiển thị placeholder nếu ảnh lỗi
                            }}
                        />
                        <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            onClick={handleRemoveImage}
                            disabled={uploading || disabled}
                            className="absolute top-0 right-0 h-6 w-6 rounded-full"
                        >
                            <X className="h-3 w-3" />
                            <span className="sr-only">Remove</span>
                        </Button>
                    </div>
                    <div className="flex flex-col gap-2">
                        <p className="text-sm font-medium truncate max-w-[200px]">
                            {fileName || 'Uploaded image'}
                        </p>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={uploading || disabled}
                            onClick={() =>
                                document.getElementById('image-upload')?.click()
                            }
                            className="h-8 w-8 p-0"
                        >
                            <Upload className="h-4 w-4" />
                            <span className="sr-only">Change</span>
                        </Button>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col gap-4">
                    <div
                        className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-muted/50 transition-colors"
                        onClick={() =>
                            document.getElementById('image-upload')?.click()
                        }
                    >
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <ImageIcon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="text-center">
                            <p className="font-medium">
                                Click to upload an image
                            </p>
                            <p className="text-xs text-muted-foreground">
                                PNG, JPEG, or GIF (max 5MB)
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {uploading && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                    />
                    <span>Uploading image...</span>
                </div>
            )}

            {error && (
                <Alert variant="destructive" className="mt-2">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
            <Input
                id="image-upload"
                key="image-upload"
                type="file"
                accept="image/png,image/jpeg,image/gif"
                onChange={handleFileChange}
                disabled={uploading || disabled}
                className="hidden"
                aria-label="Upload image"
            />
        </div>
    );
}
