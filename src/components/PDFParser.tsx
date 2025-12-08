import React, { useState } from 'react';
import * as pdfjs from 'pdfjs-dist';
import { Loader2, FileUp, FileText } from 'lucide-react';

// Use a CDN for the worker to avoid Vite bundling issues.
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const PDFParser: React.FC = () => {
    const [extractedText, setExtractedText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [fileName, setFileName] = useState<string | null>(null);

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) {
            return;
        }

        setIsLoading(true);
        setError(null);
        setExtractedText('');
        setFileName(file.name);

        try {
            const reader = new FileReader();
            reader.onload = async (e) => {
                const typedArray = new Uint8Array(e.target?.result as ArrayBuffer);
                const pdf = await pdfjs.getDocument(typedArray).promise;
                let text = '';
                for (let i = 1; i <= pdf.numPages; i++) {
                    const page = await pdf.getPage(i);
                    const content = await page.getTextContent();
                    const pageText = content.items.map(item => (item as any).str).join(' ');
                    text += pageText + '\n\n';
                }
                setExtractedText(text);
            };
            reader.readAsArrayBuffer(file);
        } catch (e) {
            setError('An error occurred while parsing the PDF.');
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 text-gray-200">
            <h2 className="text-2xl font-bold mb-4 text-purple-400">PDF Document Parser</h2>
            
            <div className="mb-4">
                <label htmlFor="pdf-upload" className="w-full inline-flex items-center justify-center px-4 py-2 border border-dashed border-gray-500 text-sm font-medium rounded-md shadow-sm text-gray-300 hover:bg-gray-700 cursor-pointer">
                    <FileUp className="mr-2" />
                    <span>{fileName || 'Select a PDF file'}</span>
                </label>
                <input
                    id="pdf-upload"
                    type="file"
                    accept="application/pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    disabled={isLoading}
                />
            </div>

            {isLoading && (
                <div className="flex items-center justify-center my-4">
                    <Loader2 className="animate-spin mr-2" />
                    <span>Parsing PDF...</span>
                </div>
            )}

            {error && <p className="text-red-500">{error}</p>}

            {extractedText && (
                <div>
                    <h3 className="text-lg font-semibold flex items-center mb-2">
                        <FileText className="mr-2" /> Extracted Text
                    </h3>
                    <textarea
                        readOnly
                        value={extractedText}
                        className="w-full h-96 bg-gray-900 text-gray-300 p-2 rounded border border-gray-700"
                        placeholder="Extracted text will appear here..."
                    />
                </div>
            )}
        </div>
    );
};

export default PDFParser;
