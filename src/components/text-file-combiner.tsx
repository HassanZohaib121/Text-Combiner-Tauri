"use client";

import type React from "react";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, Download, FileText, Combine } from "lucide-react";
import { ModeToggle } from "./ModeToggle";
import { toast } from "sonner";

export default function TextFileCombiner() {
  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);
  const [combinedContent, setCombinedContent] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [addChapter, setAddChapter] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const copyContent = async () => {
    await navigator.clipboard.writeText(combinedContent);

    toast.success("Content copied to clipboard.");
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    setSelectedFiles(files);
    setCombinedContent("");
  };

  const combineFiles = async () => {
    if (!selectedFiles || selectedFiles.length === 0) {
      alert("Please select at least one .txt file");
      return;
    }

    setIsProcessing(true);
    let combined = "";

    try {
      for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i];

        // Check if file is a text file
        if (!file.name.toLowerCase().endsWith(".txt")) {
          alert(`File "${file.name}" is not a .txt file and will be skipped.`);
          continue;
        }

        const content = await readFileContent(file);

        // Add file separator with filename
        //if (combined.length > 0) {
        //combined += "\n\n" + "=".repeat(50) + "\n"
        //}
        // combined += `FILE: ${file.name}\n`
        // combined += "=".repeat(50) + "\n\n"
        combined += "\n".repeat(5);
        combined += addChapter ? `Chapter: ` : "";
        combined += content;
      }

      setCombinedContent(combined);
    } catch (error) {
      alert("Error reading files. Please try again.");
      console.error("Error combining files:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const readFileContent = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        resolve(e.target?.result as string);
      };
      reader.onerror = () => {
        reject(new Error(`Failed to read file: ${file.name}`));
      };
      reader.readAsText(file);
    });
  };

  const downloadCombinedFile = () => {
    if (!combinedContent.trim()) {
      alert("No content to download. Please combine files first.");
      return;
    }

    const blob = new Blob([combinedContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "combined-files.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setSelectedFiles(null);
    setCombinedContent("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen min-w-screen bg-gray-50 py-8 px-4 dark:bg-gray-900">
      <div className="max-w-[90vw] mx-auto">
        {/* <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <FileText className="h-8 w-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Text File Combiner
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">
            Upload multiple .txt files and combine them into a single document
          </p>
        </div> */}

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          {/* LEFT SIDE - 1/3 */}
          <div className="lg:col-span-1 space-y-6">
            {/* File Upload Section */}
            <Card className="border-gray-200 dark:border-gray-700">
              <CardHeader className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Select Files
                </CardTitle>
                <ModeToggle />
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".txt"
                    multiple
                    onChange={handleFileSelect}
                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                  />

                  {selectedFiles && selectedFiles.length > 0 && (
                    <div>
                      <p className="text-sm font-medium mb-2">
                        Selected files ({selectedFiles.length})
                      </p>

                      <div className="bg-gray-50 dark:bg-gray-800 rounded-md p-3 max-h-48 overflow-y-auto">
                        {Array.from(selectedFiles).map((file, index) => (
                          <div key={index} className="text-sm py-1">
                            {file.name} ({(file.size / 1024).toFixed(1)} KB)
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    <Button
                      onClick={combineFiles}
                      disabled={
                        !selectedFiles ||
                        selectedFiles.length === 0 ||
                        isProcessing
                      }
                    >
                      <Combine className="h-4 w-4 mr-2" />
                      {isProcessing ? "Combining..." : "Combine Files"}
                    </Button>

                    <Button
                      variant="outline"
                      onClick={clearAll}
                      disabled={!selectedFiles && !combinedContent}
                    >
                      Clear All
                    </Button>

                    <Button
                      variant="outline"
                      onClick={() => setAddChapter(!addChapter)}
                    >
                      {addChapter ? "Remove Chapter" : "Add Chapter"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Instructions */}
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">How to use:</h3>

                <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                  <li>Select multiple .txt files.</li>
                  <li>Click Combine Files.</li>
                  <li>Review the combined content.</li>
                  <li>Copy or download the result.</li>
                </ol>

                <p className="text-xs text-muted-foreground mt-4">
                  Files are processed entirely in your browser. No data is
                  uploaded.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT SIDE - 2/3 */}
          <div className="lg:col-span-2">
            <Card className="border-gray-200 dark:border-gray-700 h-full">
              <CardHeader>
                <div className="flex flex-wrap gap-2 items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Combined Content
                  </CardTitle>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={!combinedContent.trim()}
                      onClick={copyContent}
                    >
                      Copy Content
                    </Button>

                    <Button
                      onClick={downloadCombinedFile}
                      disabled={!combinedContent.trim()}
                      variant="outline"
                      size="sm"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <Textarea
                  value={combinedContent}
                  readOnly
                  placeholder="Combined file content will appear here..."
                  className="h-[75vh] font-mono text-sm resize-none"
                />

                {combinedContent && (
                  <div className="mt-2 text-sm text-muted-foreground text-right">
                    Content length: {combinedContent.length.toLocaleString()}{" "}
                    characters
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Instructions */}
        {/* <Card className="mt-6">
          <CardContent className="pt-6">
            <h3 className="font-semibold text-gray-900 mb-2">How to use:</h3>
            <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600">
              <li>
                Click &quot;Choose Files&quot; and select multiple .txt files
              </li>
              <li>
                Click &quot;Combine Files&quot; to merge all selected files
              </li>
              <li>Review the combined content in the textarea below</li>
              <li>
                Click &quot;Download Combined File&quot; to save the result as a
                .txt file
              </li>
            </ol>
            <p className="text-xs text-gray-500 mt-3">
              Note: Files are processed entirely in your browser. No data is
              sent to any server.
            </p>
          </CardContent>
        </Card> */}
      </div>
    </div>
  );
}
