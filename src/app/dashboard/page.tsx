"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

import { events } from "@/app/data/events";
import {
  LayoutDashboard,
  Calendar,
  Users,
  Ticket,
  TrendingUp,
  Edit,
  Trash2,
  Plus,
  LogOut,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const Admin = () => {
  const { logout, isAuthenticated } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/"); // ✅ Next.js navigation
  };

  const handleAction = (action: string) => {
    toast({
      title: `${action}`,
      description: "This is a demo action. No actual changes are made.",
    });
  };

  const stats = [
    {
      label: "Total Events",
      value: events.length,
      icon: Calendar,
      color: "from-primary to-accent",
    },
    {
      label: "Total Attendees",
      value: "2,847",
      icon: Users,
      color: "from-secondary to-primary",
    },
    {
      label: "Tickets Sold",
      value: "1,234",
      icon: Ticket,
      color: "from-accent to-primary",
    },
    {
      label: "Revenue",
      value: "$45,890",
      icon: TrendingUp,
      color: "from-primary to-secondary",
    },
  ];
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("signin");
    }
  });
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8"
          >
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-linear-to-br from-primary to-accent">
                  <LayoutDashboard className="w-6 h-6 text-primary-foreground" />
                </div>
                <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                  Admin Dashboard
                </h1>
              </div>
              <p className="text-muted-foreground">
                Welcome back,{" "}
                <span className="text-primary font-semibold">Admin</span>!
                Manage your events here.
              </p>
            </div>

            <Button variant="destructive" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="p-6 rounded-2xl bg-gradient-card border border-border hover:border-primary/30 transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`p-3 rounded-xl bg-linear-to-br ${stat.color} group-hover:scale-110 transition-transform`}
                  >
                    <stat.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                </div>
                <div className="font-display text-3xl font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Events Management */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl bg-card border border-border overflow-hidden"
          >
            <div className="p-6 border-b border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="font-display text-xl font-bold text-foreground">
                Event Management
              </h2>
              <Button onClick={() => handleAction("Create New Event")}>
                <Plus className="w-4 h-4" />
                Add New Event
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/30">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Event
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground hidden md:table-cell">
                      Date
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground hidden lg:table-cell">
                      Category
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Price
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground hidden sm:table-cell">
                      Status
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {events.map((event) => (
                    <tr
                      key={event.id}
                      className="hover:bg-muted/20 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={event.image}
                            alt={event.title}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div>
                            <div className="font-semibold text-foreground">
                              {event.title}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {event.venue}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground hidden md:table-cell">
                        {event.date}
                      </td>
                      <td className="px-6 py-4 hidden lg:table-cell">
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                          {event.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-semibold text-foreground">
                        ${event.price}
                      </td>
                      <td className="px-6 py-4 hidden sm:table-cell">
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-500">
                          Active
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleAction(`Edit: ${event.title}`)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive"
                            onClick={() =>
                              handleAction(`Delete: ${event.title}`)
                            }
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Admin;
