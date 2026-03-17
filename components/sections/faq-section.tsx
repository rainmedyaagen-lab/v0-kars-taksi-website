"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { faqs } from "@/lib/site-config"

interface FAQSectionProps {
  limit?: number
  showViewAll?: boolean
}

export function FAQSection({ limit = 4, showViewAll = true }: FAQSectionProps) {
  const displayedFaqs = faqs.slice(0, limit)
  
  return (
    <div>
      <Accordion type="single" collapsible className="w-full">
        {displayedFaqs.map((faq, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="border-border/50">
            <AccordionTrigger className="text-left text-foreground hover:no-underline py-5">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pb-5">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      {showViewAll && (
        <div className="text-center mt-6">
          <Link 
            href="/sss" 
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            Tüm Soruları Görüntüle
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  )
}
