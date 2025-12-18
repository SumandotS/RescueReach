import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, X, MessageCircle } from "lucide-react";
import { faqData } from "@/lib/faq-data";

interface Message {
  type: "bot" | "user";
  content: string;
  options?: { text: string; id: string }[];
}

export function HelpChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      type: "bot",
      content: "👋 Hi! I'm the RescueReach Help Assistant. How can I help you today?",
      options: [
        { text: "Emergency Reporting", id: "emergency" },
        { text: "Using the Dashboard", id: "dashboard" },
        { text: "Account & Privacy", id: "account" },
        { text: "Browse All FAQs", id: "all" }
      ]
    }
  ]);
  const [input, setInput] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const findMatchingFAQ = (query: string) => {
    const lowerQuery = query.toLowerCase();
    
    let matches = faqData.filter(faq => 
      faq.keywords.some(keyword => lowerQuery.includes(keyword)) ||
      faq.question.toLowerCase().includes(lowerQuery)
    );

    if (matches.length === 0) {
      matches = faqData.filter(faq =>
        faq.answer.toLowerCase().includes(lowerQuery)
      );
    }

    return matches.slice(0, 3);
  };

  const handleSendMessage = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      type: "user",
      content: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsSearching(true);

    setTimeout(() => {
      const matches = findMatchingFAQ(input);

      if (matches.length > 0) {
        const botResponse: Message = {
          type: "bot",
          content: `I found some helpful answers for you:`,
          options: matches.map((faq, idx) => ({
            text: faq.question,
            id: faq.id
          })).concat({ text: "None of the above ↓", id: "none" })
        };
        setMessages(prev => [...prev, botResponse]);
      } else {
        const botResponse: Message = {
          type: "bot",
          content: `I couldn't find a specific answer to "${input}". Your issue might need direct support.`,
          options: [
            { text: "Browse All FAQs", id: "all" },
            { text: "None of the above - Need more help", id: "none" }
          ]
        };
        setMessages(prev => [...prev, botResponse]);
      }

      setIsSearching(false);
    }, 800);
  };

  const handleOptionClick = (optionId: string) => {
    const handleCategory = (category: string) => {
      const categoryKeywords: Record<string, string[]> = {
        emergency: ["report", "emergency", "location", "911"],
        dashboard: ["dashboard", "responder", "dispatch", "incident"],
        account: ["privacy", "data", "account", "security", "allergy"]
      };

      const keywords = categoryKeywords[category] || [];
      const categoryFAQs = faqData.filter(faq =>
        keywords.some(kw => faq.keywords.includes(kw))
      );

      if (categoryFAQs.length > 0) {
        const optionsMessage: Message = {
          type: "bot",
          content: `Here are the FAQs related to "${category}":`,
          options: categoryFAQs.map(faq => ({
            text: faq.question,
            id: faq.id
          })).concat({ text: "Back to categories", id: "back" })
        };
        setMessages(prev => [...prev, optionsMessage]);
      }
    };

    if (optionId === "all") {
      const optionsMessage: Message = {
        type: "bot",
        content: "All 50 FAQs are available:",
        options: faqData.slice(0, 20).map(faq => ({
          text: faq.question,
          id: faq.id
        })).concat({ text: "More FAQs →", id: "more" })
      };
      setMessages(prev => [...prev, optionsMessage]);
    } else if (optionId === "more") {
      const moreOptions: Message = {
        type: "bot",
        content: "More FAQs:",
        options: faqData.slice(20, 40).map(faq => ({
          text: faq.question,
          id: faq.id
        })).concat({ text: "Even more →", id: "more2" })
      };
      setMessages(prev => [...prev, moreOptions]);
    } else if (optionId === "more2") {
      const evenMoreOptions: Message = {
        type: "bot",
        content: "Final FAQs:",
        options: faqData.slice(40).map(faq => ({
          text: faq.question,
          id: faq.id
        })).concat({ text: "Back to categories", id: "back" })
      };
      setMessages(prev => [...prev, evenMoreOptions]);
    } else if (optionId === "back") {
      const categoryMessage: Message = {
        type: "bot",
        content: "What would you like help with?",
        options: [
          { text: "Emergency Reporting", id: "emergency" },
          { text: "Using the Dashboard", id: "dashboard" },
          { text: "Account & Privacy", id: "account" }
        ]
      };
      setMessages(prev => [...prev, categoryMessage]);
    } else if (optionId === "emergency" || optionId === "dashboard" || optionId === "account") {
      handleCategory(optionId);
    } else if (optionId === "none") {
      const supportMessage: Message = {
        type: "bot",
        content: "I'm sorry I couldn't help with your specific issue. For additional support, please contact us at support@rescuereach.com or call our support team. They'll be happy to assist you!",
        options: [
          { text: "Back to categories", id: "back" }
        ]
      };
      setMessages(prev => [...prev, supportMessage]);
    } else {
      const faq = faqData.find(f => f.id === optionId);
      if (faq) {
        const answerMessage: Message = {
          type: "bot",
          content: `**${faq.question}**\n\n${faq.answer}`
        };
        const followUpMessage: Message = {
          type: "bot",
          content: "Was this helpful?",
          options: [
            { text: "Yes, thank you!", id: "yes" },
            { text: "I need more help", id: "back" }
          ]
        };
        setMessages(prev => [...prev, answerMessage, followUpMessage]);
      }
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-full max-w-md h-screen max-h-96 flex flex-col p-0">
          <DialogHeader className="border-b p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-blue-600" />
                <DialogTitle>RescueReach Help</DialogTitle>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </DialogHeader>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg ${
                      msg.type === "user"
                        ? "bg-blue-600 text-white rounded-br-none"
                        : "bg-gray-100 text-gray-900 rounded-bl-none"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </div>
              ))}

              {messages[messages.length - 1]?.options && (
                <div className="flex flex-col gap-2 mt-4">
                  {messages[messages.length - 1].options?.map((opt) => (
                    <Button
                      key={opt.id}
                      variant="outline"
                      size="sm"
                      className="w-full justify-start text-left h-auto py-2 px-3 text-xs"
                      onClick={() => handleOptionClick(opt.id)}
                    >
                      {opt.text}
                    </Button>
                  ))}
                </div>
              )}

              <div ref={scrollRef} />
            </div>
          </ScrollArea>

          <div className="border-t p-4 flex gap-2">
            <Input
              placeholder="Ask a question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  handleSendMessage();
                }
              }}
              disabled={isSearching}
              className="text-sm"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!input.trim() || isSearching}
              size="sm"
              className="px-3"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Icon to open chat - placed inside Button from home.tsx */}
      <div
        onClick={() => setOpen(true)}
        className="cursor-pointer"
        data-testid="button-help"
      >
        <MessageCircle className="h-4 w-4" />
      </div>
    </>
  );
}
