
"use client";

import { useState } from "react";
import {
  Users,
  BriefcaseBusiness,
  CalendarDays,
  IndianRupee,
  Bell,
  Search,
  Plus,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Alert,
  AlertTitle,
  AlertDescription,
} from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

const colors = [
  ["Ink Black", "#0D1821"],
  ["Yale Blue", "#344966"],
  ["Powder Blue", "#B4CDED"],
  ["Porcelain", "#F0F4EF"],
  ["Flag Red", "#C1292E"],
];

const bookings = [
  ["SH-1024", "Aman Sharma", "Home Cleaning", "09 Dec 2026", "₹450", "Confirmed"],
  ["SH-1023", "Priya Verma", "Plumbing", "09 Dec 2026", "₹600", "Pending"],
  ["SH-1022", "Rajesh Kumar", "Electrical Repair", "08 Dec 2026", "₹350", "Completed"],
];

function Section({ title, description, children }) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </section>
  );
}

export default function ComponentsPreview() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [urgent, setUrgent] = useState(false);

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="flex items-center justify-between border-b bg-card px-6 py-4">
        <div>
          <h1 className="text-xl font-bold">SAHYOG</h1>
          <p className="text-xs text-muted-foreground">
            Cooperative Gig Services Platform
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon">
            <Bell />
          </Button>
          <Button variant="outline">Component Preview</Button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-12 p-6 md:p-10">
        {/* Introduction */}
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge>Design System</Badge>
            <h1 className="mt-3 text-3xl font-bold">
              Component Showcase
            </h1>
            <p className="text-muted-foreground">
              Vega preset with the SAHYOG brand palette.
            </p>
          </div>

          <Button onClick={() => setDialogOpen(true)}>
            <Plus />
            Open Dialog
          </Button>
        </section>

        {/* Colors */}
        <Section
          title="01. Brand Colors"
          description="The five finalized SAHYOG brand colors."
        >
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {colors.map(([name, hex]) => (
              <Card key={name}>
                <CardContent className="space-y-3 p-4">
                  <div
                    className="h-20 w-full rounded-md"
                    style={{ backgroundColor: hex }}
                  />
                  <div>
                    <p className="font-semibold">{name}</p>
                    <p className="font-mono text-sm text-muted-foreground">
                      {hex}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {/* Dashboard cards */}
        <Section
          title="02. Dashboard Cards"
          description="Statistics using the default Vega Card component."
        >
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              ["Total Customers", "1,284", Users],
              ["Active Services", "36", BriefcaseBusiness],
              ["Total Bookings", "856", CalendarDays],
              ["Revenue", "₹84,250", IndianRupee],
            ].map(([title, value, Icon]) => (
              <Card key={title}>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardDescription>{title}</CardDescription>
                  <Icon className="size-5 text-primary" />
                </CardHeader>
                <CardContent>
                  <CardTitle className="text-2xl">{value}</CardTitle>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {/* Buttons */}
        <Section
          title="03. Buttons"
          description="Default variants and sizes from Vega."
        >
          <Card>
            <CardContent className="flex flex-wrap gap-3 p-6">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link</Button>
              <Button size="sm">Small</Button>
              <Button size="lg">Large</Button>
              <Button size="icon" variant="outline">
                <Plus />
              </Button>
              <Button disabled>Disabled</Button>
            </CardContent>
          </Card>
        </Section>

        {/* Badges */}
        <Section
          title="04. Badges"
          description="Status indicators and labels."
        >
          <Card>
            <CardContent className="flex flex-wrap gap-3 p-6">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </CardContent>
          </Card>
        </Section>

        {/* Alerts */}
        <Section
          title="05. Alerts"
          description="Feedback and notification components."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Alert>
              <CheckCircle2 />
              <AlertTitle>Booking confirmed</AlertTitle>
              <AlertDescription>
                Your booking has been successfully confirmed.
              </AlertDescription>
            </Alert>

            <Alert variant="destructive">
              <AlertCircle />
              <AlertTitle>Action required</AlertTitle>
              <AlertDescription>
                Please verify the customer information.
              </AlertDescription>
            </Alert>
          </div>
        </Section>

        {/* Forms */}
        <Section
          title="06. Form Components"
          description="Input fields and interactive controls."
        >
          <Card>
            <CardContent className="grid gap-6 p-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" placeholder="Enter customer name" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone number</Label>
                <Input id="phone" placeholder="+91 98765 43210" />
              </div>

              <div className="space-y-2">
                <Label>Service type</Label>
                <Select defaultValue="cleaning">
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cleaning">Home Cleaning</SelectItem>
                    <SelectItem value="plumbing">Plumbing</SelectItem>
                    <SelectItem value="electrical">Electrical Repair</SelectItem>
                    <SelectItem value="gardening">Gardening</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" placeholder="Enter address" />
              </div>

              <div className="flex items-center gap-3">
                <Checkbox
                  id="urgent"
                  checked={urgent}
                  onCheckedChange={setUrgent}
                />
                <Label htmlFor="urgent">Urgent booking</Label>
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="notifications">Notifications</Label>
                <Switch
                  id="notifications"
                  checked={notifications}
                  onCheckedChange={setNotifications}
                />
              </div>
            </CardContent>
            <CardFooter className="justify-end gap-2">
              <Button variant="outline">Cancel</Button>
              <Button>Save Details</Button>
            </CardFooter>
          </Card>
        </Section>

        {/* Tables */}
        <Section
          title="07. Data Tables"
          description="Example customer booking records."
        >
          <Card>
            <CardHeader>
              <CardTitle>Recent Bookings</CardTitle>
              <CardDescription>
                Sample service booking information.
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Booking ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {bookings.map((booking) => (
                    <TableRow key={booking[0]}>
                      {booking.map((value, index) => (
                        <TableCell key={index}>
                          {index === 5 ? (
                            <Badge
                              variant={
                                value === "Pending"
                                  ? "secondary"
                                  : value === "Completed"
                                    ? "outline"
                                    : "default"
                              }
                            >
                              {value}
                            </Badge>
                          ) : value}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </Section>

        {/* Tabs */}
        <Section
          title="08. Tabs"
          description="Switch between related content."
        >
          <Card>
            <CardContent className="p-6">
              <Tabs defaultValue="overview">
                <TabsList>
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="customers">Customers</TabsTrigger>
                  <TabsTrigger value="services">Services</TabsTrigger>
                </TabsList>

                <TabsContent value="overview">
                  Platform overview content.
                </TabsContent>
                <TabsContent value="customers">
                  Customer management content.
                </TabsContent>
                <TabsContent value="services">
                  Service catalogue content.
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </Section>

        {/* Dialog */}
        <Section
          title="09. Dialog"
          description="Modal windows and confirmation actions."
        >
          <Card>
            <CardContent className="flex items-center justify-between gap-4 p-6">
              <p className="text-sm text-muted-foreground">
                Preview the default Vega dialog.
              </p>
              <Button onClick={() => setDialogOpen(true)}>
                Open Dialog
              </Button>
            </CardContent>
          </Card>
        </Section>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirm action</DialogTitle>
              <DialogDescription>
                This is a sample SAHYOG confirmation dialog.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button onClick={() => setDialogOpen(false)}>
                Confirm
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <footer className="border-t pt-6 text-center text-sm text-muted-foreground">
          SAHYOG · Cooperative Gig Services Platform
        </footer>
      </div>
    </main>
  );
}
