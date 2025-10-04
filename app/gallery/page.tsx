'use client';

import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Search, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

export default function GalleryPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [query, setQuery] = useState('exoplanet');
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchImages(query, 1);
  }, []);

  const fetchImages = async (searchQuery: string, currentPage: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/images?q=${encodeURIComponent(searchQuery)}&page=${currentPage}`);
      if (!response.ok) {
        throw new Error('Failed to fetch images');
      }
      const data = await response.json();
      const items = data.collection?.items || [];
      if (currentPage === 1) {
        setImages(items);
      } else {
        setImages((prev) => [...prev, ...items]);
      }
      setHasMore(items.length > 0);
    } catch (err) {
      setError('Failed to load images. Please try again.');
      toast({
        title: 'Error',
        description: 'Unable to fetch images from NASA API.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchImages(query, 1);
  };

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchImages(query, nextPage);
  };

  return (
    <div className="container mx-auto px-4 py-16 min-h-screen bg-gradient-to-b from-blue-950 to-black text-white relative overflow-hidden">
      {/* Stars Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="stars absolute inset-0 bg-[url('/stars.png')] opacity-50" /> {/* Assume a stars.png asset */}
      </div>

      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        {/* Header with NASA Branding */}
        <div className="text-center space-y-6">
          <div className="flex justify-center mb-4">
            <Image src="/nasa-space-apps-logo.png" alt="NASA Space Apps Logo" width={200} height={100} /> {/* Assume logo asset */}
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight text-orange-500 drop-shadow-lg">
            {t.gallery.title || 'Exoplanet Gallery'}
          </h1>
          <p className="text-lg text-blue-200 max-w-2xl mx-auto">
            {t.gallery.subtitle || 'Explore stunning images from NASA\'s vast collection, powered by the Space Apps Challenge.'}
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="max-w-xl mx-auto relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-blue-300" />
            <Input
              type="text"
              placeholder={t.gallery.search || 'Search for exoplanets, stars, galaxies...'}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 bg-blue-900/50 border-blue-700 text-white placeholder-blue-300 focus:ring-orange-500 focus:border-orange-500 transition-all duration-300"
            />
          </div>
          <Button type="submit" className="absolute right-0 top-0 h-full px-6 bg-orange-600 hover:bg-orange-700 transition-colors duration-300">
            Search
          </Button>
        </form>

        {/* Error Message */}
        {error && (
          <div className="text-center py-8 text-red-400">
            <p>{error}</p>
          </div>
        )}

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {images.map((item, idx) => {
            const imageUrl = item.links?.[0]?.href;
            const title = item.data?.[0]?.title || 'Untitled';
            const description = item.data?.[0]?.description || 'No description available.';

            return (
              <Dialog key={idx}>
                <DialogTrigger asChild>
                  <Card className="overflow-hidden cursor-pointer group bg-blue-900/30 border-blue-800 shadow-xl hover:shadow-orange-500/20 transition-all duration-300 transform hover:-translate-y-1">
                    <div className="relative aspect-square">
                      {imageUrl ? (
                        <Image
                          src={imageUrl}
                          alt={title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                          loading="lazy"
                        />
                      ) : (
                        <Skeleton className="w-full h-full bg-blue-800" />
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-base text-orange-400 line-clamp-2">{title}</h3>
                      <p className="text-sm text-blue-200 line-clamp-2 mt-2">{description.substring(0, 100)}...</p>
                    </div>
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-w-4xl bg-blue-950 text-white border-orange-500">
                  <DialogHeader>
                    <DialogTitle className="text-2xl text-orange-400">{title}</DialogTitle>
                    <DialogDescription className="text-blue-200">{description}</DialogDescription>
                  </DialogHeader>
                  {imageUrl && (
                    <div className="relative h-[60vh]">
                      <Image src={imageUrl} alt={title} fill className="object-contain" />
                    </div>
                  )}
                </DialogContent>
              </Dialog>
            );
          })}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, idx) => (
              <Skeleton key={idx} className="aspect-square bg-blue-800/50 rounded-lg" />
            ))}
          </div>
        )}

        {/* Load More Button */}
        {!loading && hasMore && (
          <div className="text-center mt-8">
            <Button onClick={loadMore} className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-6 text-lg transition-colors duration-300">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Load More
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}