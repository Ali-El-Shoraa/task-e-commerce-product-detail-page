import { Clock, Search, Sparkles, TrendingUp, X } from "lucide-react";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { ScrollArea } from "../ui/scroll-area";
import { popularSearches, recentSearches } from "@/constant/data";
import { useState } from "react";

export default function EnhancedSearch() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log("Searching for:", searchQuery);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        className="flex items-center gap-2 h-10 px-3 text-gray-600 hover:text-gray-900"
        onClick={() => setIsSearchOpen(true)}
      >
        <Search className="w-4 h-4" />
        <span className="text-sm hidden lg:inline-block">Search</span>
      </Button>

      {/* Enhanced Search Dialog */}
      <Dialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
        <DialogContent className="sm:max-w-2xl p-0 gap-0 rounded-xl overflow-hidden">
          <DialogHeader className="px-6 pt-6 pb-4 border-b border-gray-100">
            <DialogTitle className="flex items-center gap-2 text-lg font-semibold">
              <Search className="w-5 h-5 text-blue-600" />
              Search Products
            </DialogTitle>
          </DialogHeader>

          {/* Search Input */}
          <div className="px-6 py-4">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="What are you looking for?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 text-base sm:text-lg border-2 border-gray-200 focus:border-blue-500 rounded-xl"
                autoFocus
              />
              {searchQuery && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8"
                  onClick={() => setSearchQuery("")}
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </form>
          </div>

          {/* Search Suggestions */}
          <ScrollArea className="max-h-[60vh] sm:max-h-96">
            {/* Popular Searches */}
            {!searchQuery && (
              <div className="px-6 py-4 border-b border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-4 h-4 text-orange-500" />
                  <h3 className="font-semibold text-gray-900">
                    Popular Searches
                  </h3>
                </div>
                <div className="space-y-2">
                  {popularSearches.map((item, index) => (
                    <Button
                      key={index}
                      variant="ghost"
                      className="w-full justify-start h-auto py-2 px-3 rounded-lg hover:bg-gray-50"
                      onClick={() => {
                        setSearchQuery(item.term);
                        handleSearch(
                          new Event(
                            "submit"
                          ) as unknown as React.FormEvent<HTMLFormElement>
                        );
                      }}
                    >
                      <div className="flex items-center gap-3 w-full">
                        <span className="text-sm text-gray-700">
                          {item.term}
                        </span>
                        {item.trending && (
                          <Sparkles className="w-3 h-3 text-orange-500 ml-auto" />
                        )}
                      </div>
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Recent Searches */}
            {!searchQuery && (
              <div className="px-6 py-4">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <h3 className="font-semibold text-gray-900">
                    Recent Searches
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((term, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="rounded-full"
                      onClick={() => {
                        setSearchQuery(term);
                        handleSearch(
                          new Event(
                            "submit"
                          ) as unknown as React.FormEvent<HTMLFormElement>
                        );
                      }}
                    >
                      {term}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Search Results Preview */}
            {searchQuery && (
              <div className="px-6 py-4">
                <p className="text-sm text-gray-600 mb-4">
                  Press Enter to search for "{searchQuery}"
                </p>
                <div className="space-y-2">
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                    onClick={handleSearch}
                  >
                    Search for "{searchQuery}"
                  </Button>
                </div>
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
}
