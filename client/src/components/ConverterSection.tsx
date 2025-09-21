import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Download, Globe, Loader2, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ConverterSection() {
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isConverted, setIsConverted] = useState(false);
  const [markdownContent, setMarkdownContent] = useState("");
  const [error, setError] = useState("");
  const { toast } = useToast();

  const validateUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleConvert = async () => {
    if (!url.trim()) {
      setError("Please enter a URL");
      return;
    }

    if (!validateUrl(url)) {
      setError("Please enter a valid URL");
      setTimeout(() => setError(""), 3000);
      return;
    }

    setError("");
    setIsLoading(true);
    
    // Simulate conversion process
    setTimeout(() => {
      const mockMarkdown = `# Sample Converted Content

This is a sample of what your converted Markdown would look like. The actual conversion would extract the main content from the webpage and format it as clean Markdown.

## Features Extracted

- **Headings**: Properly formatted H1-H6 tags
- **Paragraphs**: Clean text content without HTML noise
- **Lists**: Both ordered and unordered lists
- **Links**: Preserved as Markdown links
- **Images**: Converted to Markdown image syntax
- **Code blocks**: Syntax highlighted code sections

## Sample Code Block

\`\`\`javascript
function convertToMarkdown(html) {
  // This would be the actual conversion logic
  return cleanMarkdown;
}
\`\`\`

> This is a sample blockquote that would be preserved in the conversion.

### Links and References

- [Original URL](${url})
- Generated on: ${new Date().toLocaleDateString()}

---

*Note: This is mock content for demonstration purposes.*`;

      setMarkdownContent(mockMarkdown);
      setIsLoading(false);
      setIsConverted(true);
      
      toast({
        title: "Conversion Complete!",
        description: "Your webpage has been successfully converted to Markdown.",
      });
    }, 2000);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdownContent);
      toast({
        title: "Copied to clipboard!",
        description: "The Markdown content has been copied to your clipboard.",
      });
    } catch (err) {
      toast({
        title: "Copy failed",
        description: "Unable to copy to clipboard. Please select and copy manually.",
        variant: "destructive",
      });
    }
  };

  const handleDownload = () => {
    const blob = new Blob([markdownContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'converted-content.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Download started!",
      description: "Your Markdown file is being downloaded.",
    });
  };

  const handleReset = () => {
    setUrl("");
    setIsConverted(false);
    setMarkdownContent("");
    setError("");
  };

  return (
    <section id="converter" className="py-24 px-6 max-w-4xl mx-auto">
      <Card className="hover-elevate transition-all duration-300">
        <CardHeader className="text-center pb-8">
          <CardTitle className="text-3xl font-semibold mb-4">
            Web to Markdown Converter
          </CardTitle>
          <p className="text-muted-foreground text-lg">
            Enter any webpage URL and get clean, formatted Markdown content
          </p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {!isConverted ? (
            <>
              {/* URL Input */}
              <div className="space-y-2">
                <div className="relative">
                  <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="url"
                    placeholder="https://example.com/article"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className={`pl-12 h-14 text-lg ${error ? 'border-destructive animate-shake' : ''}`}
                    disabled={isLoading}
                    data-testid="input-url"
                  />
                </div>
                {error && (
                  <p className="text-destructive text-sm font-medium animate-fade-in">
                    {error}
                  </p>
                )}
              </div>

              {/* Convert Button */}
              <Button
                onClick={handleConvert}
                disabled={isLoading || !url.trim()}
                className="w-full h-14 text-lg font-medium"
                data-testid="button-convert"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Converting...
                  </>
                ) : (
                  "Convert to Markdown"
                )}
              </Button>

              {/* Loading State */}
              {isLoading && (
                <div className="space-y-4 animate-fade-in">
                  <div className="bg-muted rounded-lg p-6">
                    <div className="flex items-center justify-center space-x-2 mb-4">
                      <Loader2 className="h-5 w-5 animate-spin text-primary" />
                      <span className="text-sm font-medium">Fetching & Converting...</span>
                    </div>
                    
                    {/* Progress skeleton */}
                    <div className="space-y-3">
                      {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="space-y-2">
                          <div className="h-3 bg-background rounded animate-pulse" />
                          <div 
                            className="h-3 bg-background rounded animate-pulse"
                            style={{ width: `${60 + i * 10}%` }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {/* Success State */}
              <div className="flex items-center justify-center space-x-2 text-chart-3 mb-6 animate-fade-in">
                <CheckCircle2 className="h-6 w-6" />
                <span className="font-medium">Conversion Complete!</span>
              </div>

              {/* Markdown Output */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">Converted Markdown</h3>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleCopy}
                      data-testid="button-copy"
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      Copy
                    </Button>
                    <Button
                      size="sm"
                      onClick={handleDownload}
                      className="animate-slide-in-right"
                      data-testid="button-download"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download .md
                    </Button>
                  </div>
                </div>
                
                <Textarea
                  value={markdownContent}
                  readOnly
                  className="min-h-[400px] font-mono text-sm bg-muted/50"
                  data-testid="textarea-output"
                />
              </div>

              {/* Reset Button */}
              <Button
                variant="outline"
                onClick={handleReset}
                className="w-full mt-6"
                data-testid="button-reset"
              >
                Convert Another URL
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </section>
  );
}