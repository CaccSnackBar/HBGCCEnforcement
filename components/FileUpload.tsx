import React, { useCallback, useState } from 'react';
import { UploadIcon, XIcon } from './Icons';

interface FileUploadProps {
  files: File[];
  setFiles: React.Dispatch<React.SetStateAction<File[]>>;
  disabled: boolean;
  accentColor: 'red' | 'blue';
}

export const FileUpload: React.FC<FileUploadProps> = ({ files, setFiles, disabled, accentColor }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...newFiles].slice(0, 10)); // Limit to 10 files
    }
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (disabled) return;
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files).filter((file: File) => file.type.startsWith('image/'));
      setFiles(prev => [...prev, ...newFiles].slice(0, 10));
    }
  }, [disabled, setFiles]);

  const handleDragEvents = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (disabled) return;
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const accentClasses = {
    red: {
      border: 'border-red-500',
      bg: 'bg-red-500/10',
      text: 'text-red-400',
    },
    blue: {
      border: 'border-blue-500',
      bg: 'bg-blue-500/10',
      text: 'text-blue-400',
    }
  };

  return (
    <div className="bg-[#1c1c22] p-4 rounded-lg border border-gray-800">
      <div
        onDrop={handleDrop}
        onDragEnter={handleDragEvents}
        onDragOver={handleDragEvents}
        onDragLeave={handleDragEvents}
        className={`relative flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-md transition-colors ${
          isDragging ? `${accentClasses[accentColor].border} ${accentClasses[accentColor].bg}` : 'border-gray-700'
        } ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
      >
        <UploadIcon className="h-10 w-10 text-gray-500 mb-2" />
        <p className="text-sm font-medium text-gray-400">
          <span className={`${accentClasses[accentColor].text}`}>Click to upload</span> or drag and drop
        </p>
        <p className="text-xs text-gray-500">PNG or JPG (max 10 files)</p>
        <input
          type="file"
          multiple
          accept="image/png, image/jpeg"
          onChange={handleFileChange}
          disabled={disabled}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>
      {files.length > 0 && (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {files.map((file, index) => (
            <div key={index} className="relative group">
              <div className="aspect-square rounded-md overflow-hidden border border-gray-700">
                <img
                  src={URL.createObjectURL(file)}
                  alt={file.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <button
                onClick={() => removeFile(index)}
                className="absolute top-1 right-1 bg-black/70 rounded-full p-1 text-white hover:bg-red-500 transition-colors opacity-0 group-hover:opacity-100"
                aria-label="Remove file"
                disabled={disabled}
              >
                <XIcon className="h-4 w-4" />
              </button>
              <p className="text-xs text-gray-400 truncate mt-1">{file.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
