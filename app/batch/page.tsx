'use client';

import { useState, useCallback } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { predictBatch } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { Upload, Download, Loader as Loader2 } from 'lucide-react';

interface BatchResult {
  row_index: number;
  label: string;
  probabilities: {
    CONFIRMED: number;
    CANDIDATE: number;
    'FALSE POSITIVE': number;
  };
}

interface BatchSummary {
  total_rows: number;
  class_distribution: Record<string, number>;
  error_count?: number;
}

interface BatchResponse {
  results: BatchResult[];
  summary: BatchSummary;
}

export default function BatchPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<BatchResponse | null>(null);
  const [file, setFile] = useState<File | null>(null);

  // ✅ Drag & drop upload
  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile && droppedFile.name.endsWith('.csv')) {
        setFile(droppedFile);
      } else {
        toast({
          title: 'Invalid File',
          description: 'Please upload a CSV file',
          variant: 'destructive',
        });
      }
    },
    [toast]
  );

  // ✅ Normal file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.name.endsWith('.csv')) {
        setFile(selectedFile);
      } else {
        toast({
          title: 'Invalid File',
          description: 'Please upload a CSV file',
          variant: 'destructive',
        });
      }
    }
  };

  // ✅ Submit to API
  const handleSubmit = async () => {
    if (!file) {
      toast({
        title: 'No File',
        description: 'Please select a CSV file',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    setResults(null);

    try {
      const response: BatchResponse = await predictBatch(file);
      setResults(response);
      toast({
        title: 'Batch Processing Complete',
        description: `Processed ${response.summary.total_rows} rows`,
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error?.message || 'Batch prediction failed',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  // ✅ Export results to CSV
  const exportResults = () => {
    if (!results) return;

    const csvContent = [
      ['Row Index', 'Label', 'CONFIRMED', 'CANDIDATE', 'FALSE POSITIVE'],
      ...results.results.map((r) => [
        r.row_index,
        r.label,
        r.probabilities.CONFIRMED?.toFixed(4) || '',
        r.probabilities.CANDIDATE?.toFixed(4) || '',
        r.probabilities['FALSE POSITIVE']?.toFixed(4) || '',
      ]),
    ]
      .map((row) => row.join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'exovision_results.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Page Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">{t.batch.title}</h1>
          <p className="text-muted-foreground">{t.batch.subtitle}</p>
        </div>

        {/* Upload Card */}
        <Card className="p-8">
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className="border-2 border-dashed border-border rounded-lg p-12 text-center space-y-4 hover:border-primary transition-colors cursor-pointer"
            onClick={() => document.getElementById('file-input')?.click()}
          >
            <Upload className="h-12 w-12 mx-auto text-muted-foreground" />
            <div>
              <p className="text-lg font-medium">{t.batch.dragDrop}</p>
              {file && (
                <p className="text-sm text-muted-foreground mt-2">
                  Selected: {file.name}
                </p>
              )}
            </div>
            <input
              id="file-input"
              type="file"
              accept=".csv"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          <Button
            onClick={handleSubmit}
            disabled={loading || !file}
            className="w-full mt-6"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                {t.batch.upload}
              </>
            )}
          </Button>
        </Card>

        {/* Results */}
        {results && (
          <div className="space-y-6">
            {/* Summary */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-4">{t.batch.summary}</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Rows</p>
                  <p className="text-2xl font-bold">{results.summary.total_rows}</p>
                </div>
                {Object.entries(results.summary.class_distribution || {}).map(
                  ([label, count]) => (
                    <div key={label}>
                      <p className="text-sm text-muted-foreground">{label}</p>
                      <p className="text-2xl font-bold">{count}</p>
                    </div>
                  )
                )}
              </div>
            </Card>

            {/* Table */}
            <Card className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">{t.batch.results}</h2>
                <Button onClick={exportResults} variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  {t.batch.export}
                </Button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Row</th>
                      <th className="text-left p-2">Label</th>
                      <th className="text-left p-2">CONFIRMED</th>
                      <th className="text-left p-2">CANDIDATE</th>
                      <th className="text-left p-2">FALSE POSITIVE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.results.slice(0, 100).map((result) => (
                      <tr
                        key={result.row_index}
                        className="border-b hover:bg-muted/50"
                      >
                        <td className="p-2">{result.row_index}</td>
                        <td className="p-2 font-medium">{result.label}</td>
                        <td className="p-2">
                          {(result.probabilities.CONFIRMED * 100).toFixed(1)}%
                        </td>
                        <td className="p-2">
                          {(result.probabilities.CANDIDATE * 100).toFixed(1)}%
                        </td>
                        <td className="p-2">
                          {(result.probabilities['FALSE POSITIVE'] * 100).toFixed(
                            1
                          )}
                          %
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {results.results.length > 100 && (
                  <p className="text-sm text-muted-foreground mt-4 text-center">
                    Showing first 100 of {results.results.length} results. Export
                    to see all.
                  </p>
                )}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
