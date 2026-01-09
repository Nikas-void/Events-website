"use client";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { events, getEventBySlug } from "@/app/data/events";
import { use } from "react";

import Footer from "@/components/footer";
import EventCard from "@/components/eventcard";
import {
  Calendar,
  Clock,
  MapPin,
  Ticket,
  ArrowLeft,
  Users,
  Star,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import Link from "next/link";

interface EventDetailsProps {
  params: Promise<{ slug: string }>;
}

const EventDetails = ({ params }: EventDetailsProps) => {
  const router = useRouter();
  const { slug } = use(params);

  const event = slug ? getEventBySlug(slug) : undefined;

  const relatedEvents = events
    .filter((e) => e.id !== event?.id && e.category === event?.category)
    .slice(0, 2);

  const handleBuyTicket = () => {
    toast({
      title: "Ticket Reserved! 🎉",
      description: `Your ticket for ${event?.title} has been reserved. This is a demo - no actual payment processed.`,
    });
  };
  if (!event) {
    return (
      <div className="h-screen w-full justify-center text-3xl items-center flex flex-col ">
        <div className="text-primary">404</div>
        Not Found Event{" "}
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Image */}
      <section className="relative h-[60vh] min-h-125">
        <img
          src={event?.image}
          alt={event?.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/50 to-transparent" />

        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-24 left-4 md:left-8"
        >
          <Button
            variant="ghost"
            className="glass"
            onClick={() => router.push("/events")}
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Events
          </Button>
        </motion.div>
      </section>

      {/* Event Info */}
      <section className="relative -mt-32 pb-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Header Card */}
              <div className="p-8 rounded-2xl bg-gradient-card border border-border shadow-card">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full text-sm font-semibold bg-primary/20 text-primary">
                    {event.category}
                  </span>
                  {event.featured && (
                    <span className="px-3 py-1 rounded-full text-sm font-semibold bg-accent/20 text-accent flex items-center gap-1">
                      <Star className="w-3 h-3" /> Featured
                    </span>
                  )}
                </div>

                <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
                  {event.title}
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Date</div>
                      <div className="text-foreground font-medium">
                        {event.date}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Time</div>
                      <div className="text-foreground font-medium">
                        {event.time}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Venue</div>
                      <div className="text-foreground font-medium">
                        {event.venue}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="p-8 rounded-2xl bg-card border border-border">
                <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                  About This Event
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {event.fullDescription}
                </p>
              </div>

              {/* Location */}
              <div className="p-8 rounded-2xl bg-card border border-border flex justify-between">
                <div>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                    Location
                  </h2>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-foreground font-semibold">
                        {event.venue}
                      </div>
                      <div className="text-muted-foreground">
                        <Link href={event.location}>{event.venue}</Link>
                      </div>
                    </div>
                  </div>
                </div>
                <iframe
                  src={event.location}
                  width="500"
                  height="300"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </motion.div>

            {/* Sidebar - Ticket Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:sticky lg:top-24 h-fit"
            >
              <div className="p-8 rounded-2xl bg-gradient-card border border-border shadow-glow">
                <div className="text-center mb-6">
                  <div className="text-muted-foreground text-sm mb-1">
                    Starting from
                  </div>
                  <div className="font-display text-5xl font-bold text-gradient-primary">
                    ${event.price}
                  </div>
                  <div className="text-muted-foreground text-sm mt-1">
                    per person
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <span className="text-muted-foreground">
                      Tickets Available
                    </span>
                    <span className="text-foreground font-semibold">156</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Users className="w-4 h-4" /> Attending
                    </span>
                    <span className="text-foreground font-semibold">344</span>
                  </div>
                </div>

                <Button
                  variant="default"
                  size="lg"
                  className="w-full"
                  onClick={handleBuyTicket}
                >
                  <Ticket className="w-5 h-5" />
                  Buy Ticket
                </Button>

                <p className="text-center text-xs text-muted-foreground mt-4">
                  Secure checkout • Instant confirmation
                </p>
              </div>
            </motion.div>
          </div>

          {/* Related Events */}
          {relatedEvents.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16"
            >
              <h2 className="font-display text-3xl font-bold text-foreground mb-8">
                Similar Events
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedEvents.map((event, index) => (
                  <EventCard key={event.id} event={event} index={index} />
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EventDetails;
