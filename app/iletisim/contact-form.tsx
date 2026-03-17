"use client"

import { useState } from "react"
import { Loader2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { siteConfig } from "@/lib/site-config"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Create WhatsApp message
    const whatsappMessage = `Merhaba, web sitesinden yazıyorum.

İsim: ${formData.name}
Telefon: ${formData.phone}
E-posta: ${formData.email}
Hizmet: ${formData.service}
Mesaj: ${formData.message}`

    // Open WhatsApp with the message
    window.open(
      `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`,
      "_blank"
    )
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="bg-primary/10 rounded-xl p-8 text-center">
        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
          <svg viewBox="0 0 24 24" className="w-8 h-8 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">Mesajınız Alındı!</h3>
        <p className="text-muted-foreground mb-4">
          WhatsApp üzerinden de iletişime geçebilirsiniz. En kısa sürede size dönüş yapacağız.
        </p>
        <Button onClick={() => setIsSubmitted(false)} variant="outline">
          Yeni Mesaj Gönder
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Adınız Soyadınız *</Label>
          <Input
            id="name"
            required
            placeholder="Örn: Ahmet Yılmaz"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Telefon Numaranız *</Label>
          <Input
            id="phone"
            type="tel"
            required
            placeholder="Örn: 0555 123 4567"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="email">E-posta Adresiniz</Label>
          <Input
            id="email"
            type="email"
            placeholder="Örn: ahmet@email.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="service">Hizmet Türü</Label>
          <Select 
            value={formData.service} 
            onValueChange={(value) => setFormData({ ...formData, service: value })}
          >
            <SelectTrigger id="service">
              <SelectValue placeholder="Hizmet seçin" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="havalimani">Havalimanı Transferi</SelectItem>
              <SelectItem value="sehirici">Şehir İçi Taksi</SelectItem>
              <SelectItem value="turistik">Turistik Tur</SelectItem>
              <SelectItem value="sehirlerarasi">Şehirlerarası Transfer</SelectItem>
              <SelectItem value="kurumsal">Kurumsal Hizmet</SelectItem>
              <SelectItem value="diger">Diğer</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Mesajınız *</Label>
        <Textarea
          id="message"
          required
          placeholder="Transfer detaylarını veya sorunuzu yazın..."
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        />
      </div>

      <Button type="submit" size="lg" className="w-full gap-2" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Gönderiliyor...
          </>
        ) : (
          <>
            <Send className="h-5 w-5" />
            Mesaj Gönder
          </>
        )}
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        Formu göndererek{" "}
        <a href="/gizlilik-politikasi" className="text-primary hover:underline">
          Gizlilik Politikamızı
        </a>{" "}
        kabul etmiş olursunuz.
      </p>
    </form>
  )
}
