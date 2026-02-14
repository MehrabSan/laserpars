import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Send, FileText, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface QuoteFormData {
  name: string;
  phone: string;
  material: string;
  dimensions: string;
  quantity: string;
  description: string;
}

const QuoteRequestForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<QuoteFormData>({
    name: "",
    phone: "",
    material: "",
    dimensions: "",
    quantity: "",
    description: "",
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const phoneNumber = "09128578099";

  const materials = [
    "چوب",
    "MDF",
    "پلکسی گلاس",
    "فلز",
    "چرم",
    "شیشه",
    "کاغذ و مقوا",
    "پارچه",
    "سایر"
  ];

  const handleInputChange = (field: keyof QuoteFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "خطا",
          description: "حجم فایل نباید بیشتر از ۱۰ مگابایت باشد",
          variant: "destructive",
        });
        return;
      }
      setSelectedFile(file);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name.trim() || !formData.phone.trim()) {
      toast({
        title: "خطا",
        description: "لطفاً نام و شماره تماس را وارد کنید",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    // Create message for WhatsApp
    let message = `🔷 *درخواست استعلام قیمت*\n\n`;
    message += `👤 نام: ${formData.name}\n`;
    message += `📞 شماره تماس: ${formData.phone}\n`;
    
    if (formData.material) {
      message += `📦 جنس متریال: ${formData.material}\n`;
    }
    if (formData.dimensions) {
      message += `📐 ابعاد: ${formData.dimensions}\n`;
    }
    if (formData.quantity) {
      message += `🔢 تعداد/تیراژ: ${formData.quantity}\n`;
    }
    if (formData.description) {
      message += `📝 توضیحات:\n${formData.description}\n`;
    }
    if (selectedFile) {
      message += `\n📎 فایل پیوست: ${selectedFile.name}\n`;
      message += `⚠️ لطفاً فایل طرح را پس از شروع مکالمه ارسال کنید`;
    }

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/98${phoneNumber.substring(1)}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappUrl, "_blank");

    toast({
      title: "در حال انتقال به واتساپ",
      description: selectedFile 
        ? "لطفاً پس از شروع مکالمه، فایل طرح خود را ارسال کنید" 
        : "درخواست شما آماده ارسال است",
    });

    setIsSubmitting(false);
  };

  return (
    <section id="quote-form" className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            استعلام قیمت <span className="text-primary">آنلاین</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            فرم زیر را تکمیل کنید تا کارشناسان ما در اسرع وقت با شما تماس بگیرند
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
          <div className="bg-card border border-border rounded-xl p-6 md:p-8 space-y-6 laser-border">
            {/* Name & Phone */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">نام و نام خانوادگی *</Label>
                <Input
                  id="name"
                  placeholder="نام شما"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="bg-background"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">شماره تماس *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="bg-background text-left"
                  dir="ltr"
                  required
                />
              </div>
            </div>

            {/* Material & Dimensions */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="material">جنس متریال</Label>
                <Select onValueChange={(value) => handleInputChange("material", value)}>
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="انتخاب کنید" />
                  </SelectTrigger>
                  <SelectContent>
                    {materials.map((material) => (
                      <SelectItem key={material} value={material}>
                        {material}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="dimensions">ابعاد (سانتی‌متر)</Label>
                <Input
                  id="dimensions"
                  placeholder="مثال: ۲۰ × ۳۰"
                  value={formData.dimensions}
                  onChange={(e) => handleInputChange("dimensions", e.target.value)}
                  className="bg-background"
                />
              </div>
            </div>

            {/* Quantity */}
            <div className="space-y-2">
              <Label htmlFor="quantity">تعداد / تیراژ</Label>
              <Input
                id="quantity"
                placeholder="مثال: ۱۰۰ عدد"
                value={formData.quantity}
                onChange={(e) => handleInputChange("quantity", e.target.value)}
                className="bg-background"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">توضیحات پروژه</Label>
              <Textarea
                id="description"
                placeholder="جزئیات پروژه، نوع برش یا حکاکی مورد نظر و هر توضیح دیگری را بنویسید..."
                value={formData.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                className="bg-background min-h-[120px]"
              />
            </div>

            {/* File Upload */}
            <div className="space-y-2">
              <Label>آپلود فایل طرح (اختیاری)</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                {selectedFile ? (
                  <div className="flex items-center justify-center gap-3">
                    <FileText className="w-8 h-8 text-primary" />
                    <div className="text-right">
                      <p className="font-medium">{selectedFile.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={removeFile}
                      className="text-destructive hover:text-destructive"
                    >
                      <X className="w-5 h-5" />
                    </Button>
                  </div>
                ) : (
                  <label className="cursor-pointer block">
                    <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground mb-1">
                      فایل طرح خود را اینجا بکشید یا کلیک کنید
                    </p>
                    <p className="text-xs text-muted-foreground">
                      فرمت‌های مجاز: PDF, AI, CDR, DXF, PNG, JPG (حداکثر ۱۰ مگابایت)
                    </p>
                    <input
                      type="file"
                      className="hidden"
                      accept=".pdf,.ai,.cdr,.dxf,.png,.jpg,.jpeg,.svg"
                      onChange={handleFileChange}
                    />
                  </label>
                )}
              </div>
              {selectedFile && (
                <p className="text-sm text-amber-500">
                  ⚠️ فایل انتخاب شده را پس از باز شدن واتساپ، مستقیماً در چت ارسال کنید
                </p>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              size="lg"
              className="w-full text-lg gap-2"
              disabled={isSubmitting}
            >
              <Send className="w-5 h-5" />
              ارسال درخواست از طریق واتساپ
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              پس از ارسال درخواست، کارشناسان ما در اسرع وقت با شما تماس خواهند گرفت
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default QuoteRequestForm;
