import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Package, Tag, Layers, CheckCircle2, XCircle, Loader2, RefreshCw } from "lucide-react";

export default function Product() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [error, setError] = useState(null);

  // Form states
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("");
  const [available, setAvailable] = useState(true);

  const apiBase = import.meta.env.PROD ? "" : "http://localhost:8000";

  const fetchProducts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`${apiBase}/api/product`);
      if (!response.ok) {
        throw new Error("Failed to load products");
      }
      const data = await response.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Error loading products");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`${apiBase}/api/product`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          price: parseFloat(price) || 0,
          stock: parseInt(stock, 10) || 0,
          category: category.trim() || "General",
          available: Boolean(available),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to add product");
      }

      await response.json();

      // Reset form
      setName("");
      setPrice("");
      setStock("");
      setCategory("");
      setAvailable(true);
      setShowAddForm(false);

      // Refresh list
      await fetchProducts();
    } catch (err) {
      setError(err.message || "Error adding product");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] p-6 bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-border/40 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-2">
              <Package className="size-8 text-primary" />
              <span>Products Catalog</span>
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Manage and view all inventory items fetched from the fullstack API.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={fetchProducts}
              disabled={isLoading}
              className="inline-flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className={`size-4 ${isLoading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </Button>
            <Button
              onClick={() => setShowAddForm(!showAddForm)}
              className="inline-flex items-center gap-2 cursor-pointer font-medium"
            >
              <Plus className="size-4" />
              <span>{showAddForm ? "Close Form" : "Add Product"}</span>
            </Button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-sm font-medium">
            {error}
          </div>
        )}

        {/* Add Product Form Card */}
        {showAddForm && (
          <Card className="p-6 border border-primary/30 bg-card/90 backdrop-blur-md shadow-xl rounded-2xl animate-in fade-in slide-in-from-top-4 duration-200">
            <h2 className="text-lg font-bold mb-4">Create New Product</h2>
            <form onSubmit={handleAddProduct} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Product Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Wireless Headphones"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Category
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Electronics"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Price ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder="99.99"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Stock Quantity
                </label>
                <input
                  type="number"
                  required
                  placeholder="50"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="space-y-1.5 flex flex-col justify-end">
                <label className="flex items-center gap-2 h-10 cursor-pointer select-none text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={available}
                    onChange={(e) => setAvailable(e.target.checked)}
                    className="size-4 rounded border-border text-primary focus:ring-primary"
                  />
                  <span>Available for Sale</span>
                </label>
              </div>

              <div className="flex items-end">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-10 font-semibold cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="size-4 animate-spin" />
                      Saving...
                    </span>
                  ) : (
                    "Save Product"
                  )}
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Product Grid */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground gap-3">
            <Loader2 className="size-8 animate-spin text-primary" />
            <p className="text-sm font-medium">Loading products from /api/product...</p>
          </div>
        ) : products.length === 0 ? (
          <Card className="p-12 text-center border-dashed border-2 border-border/60 rounded-2xl space-y-4">
            <Package className="size-12 mx-auto text-muted-foreground/50" />
            <div className="space-y-1">
              <h3 className="font-semibold text-lg">No Products Found</h3>
              <p className="text-sm text-muted-foreground">
                There are currently no products in the catalog. Click &apos;Add Product&apos; above to create one.
              </p>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((item, idx) => (
              <Card
                key={item.id || idx}
                className="p-6 border border-border/60 bg-card/80 backdrop-blur-sm shadow-md hover:shadow-xl transition-all duration-200 rounded-2xl flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                      <Tag className="size-3" />
                      {item.category || "General"}
                    </span>

                    <span className="inline-flex items-center gap-1 text-xs font-medium">
                      {item.available ? (
                        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="size-3.5" />
                          In Stock ({item.stock})
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-destructive">
                          <XCircle className="size-3.5" />
                          Unavailable
                        </span>
                      )}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-foreground line-clamp-1">
                    {item.name}
                  </h3>
                </div>

                <div className="flex items-center justify-between border-t border-border/40 pt-4">
                  <div className="space-y-0.5">
                    <span className="text-xs text-muted-foreground uppercase font-semibold">Price</span>
                    <p className="text-2xl font-extrabold text-primary">
                      ${Number(item.price || 0).toFixed(2)}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Layers className="size-3.5" />
                    <span>Qty: {item.stock || 0}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
