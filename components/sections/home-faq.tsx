"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { faqs } from "@/lib/site-config"

export function HomeFAQ() {
  return (
    <section className="py-14 lg:py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-sm font-semibold text-primary mb-2 block">SSS</span>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
              Sıkça Sorulan Sorular
            </h2>
            <p className="text-muted-foreground">
              Kars taksi hizmeti hakkında merak edilenler
            </p>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.slice(0, 5).map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-card rounded-xl px-6 border border-border/50 shadow-sm">
                <AccordionTrigger className="text-left font-semibold py-5 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="text-center mt-8">
            <Button asChild variant="outline" size="lg">
              <Link href="/sss">
                Tüm Soruları Gör
                <ChevronRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
