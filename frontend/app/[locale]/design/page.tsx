import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Typography } from "@/components/ui/typography";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function DesignPage() {
  return (
    <div className="container mx-auto py-12 space-y-16">
      <div className="space-y-4">
        <Typography variant="h1">Design System</Typography>
        <Typography variant="lead">
          A collection of components and styles for the Family Legacy App.
        </Typography>
      </div>

      <section className="space-y-8">
        <Typography variant="h2">Typography</Typography>
        <div className="space-y-4 p-6 border rounded-lg bg-card">
          <Typography variant="h1">Heading 1 - Playfair Display</Typography>
          <Typography variant="h2">Heading 2 - Playfair Display</Typography>
          <Typography variant="h3">Heading 3 - Playfair Display</Typography>
          <Typography variant="h4">Heading 4 - Playfair Display</Typography>
          <Typography variant="p">
            Body text - Inter. Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Typography>
          <Typography variant="small">Small text - Inter</Typography>
          <Typography variant="muted">Muted text - Inter</Typography>
        </div>
      </section>

      <section className="space-y-8">
        <Typography variant="h2">Colors</Typography>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <div className="h-24 rounded-md bg-background border shadow-sm flex items-center justify-center text-sm">Background</div>
            <Typography variant="small" className="text-center block">Background</Typography>
          </div>
          <div className="space-y-2">
            <div className="h-24 rounded-md bg-card border shadow-sm flex items-center justify-center text-sm">Card</div>
            <Typography variant="small" className="text-center block">Card</Typography>
          </div>
          <div className="space-y-2">
            <div className="h-24 rounded-md bg-primary text-primary-foreground flex items-center justify-center text-sm">Primary</div>
            <Typography variant="small" className="text-center block">Primary</Typography>
          </div>
          <div className="space-y-2">
            <div className="h-24 rounded-md bg-secondary text-secondary-foreground flex items-center justify-center text-sm">Secondary</div>
            <Typography variant="small" className="text-center block">Secondary</Typography>
          </div>
          <div className="space-y-2">
            <div className="h-24 rounded-md bg-accent text-accent-foreground flex items-center justify-center text-sm">Accent</div>
            <Typography variant="small" className="text-center block">Accent</Typography>
          </div>
          <div className="space-y-2">
            <div className="h-24 rounded-md bg-muted text-muted-foreground flex items-center justify-center text-sm">Muted</div>
            <Typography variant="small" className="text-center block">Muted</Typography>
          </div>
          <div className="space-y-2">
            <div className="h-24 rounded-md bg-destructive text-destructive-foreground flex items-center justify-center text-sm">Destructive</div>
            <Typography variant="small" className="text-center block">Destructive</Typography>
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <Typography variant="h2">Components</Typography>
        
        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Buttons</CardTitle>
              <CardDescription>Various button styles and states.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-4">
                <Button>Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="link">Link</Button>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button size="sm">Small</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Large</Button>
                <Button size="icon">Icon</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Inputs & Forms</CardTitle>
              <CardDescription>Input fields and form elements.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" placeholder="Enter your email" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" placeholder="Enter your name" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Tabs</CardTitle>
            <CardDescription>Tabbed content navigation.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="account" className="w-[400px]">
              <TabsList>
                <TabsTrigger value="account">Account</TabsTrigger>
                <TabsTrigger value="password">Password</TabsTrigger>
              </TabsList>
              <TabsContent value="account">Make changes to your account here.</TabsContent>
              <TabsContent value="password">Change your password here.</TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-8">
        <Typography variant="h2">Data Display</Typography>
        <Card>
          <CardHeader>
            <CardTitle>Table</CardTitle>
            <CardDescription>A standard table for displaying data.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableCaption>A list of your recent invoices.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">Invoice</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">INV-001</TableCell>
                  <TableCell>Paid</TableCell>
                  <TableCell>Credit Card</TableCell>
                  <TableCell className="text-right">$250.00</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">INV-002</TableCell>
                  <TableCell>Pending</TableCell>
                  <TableCell>PayPal</TableCell>
                  <TableCell className="text-right">$150.00</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">INV-003</TableCell>
                  <TableCell>Unpaid</TableCell>
                  <TableCell>Bank Transfer</TableCell>
                  <TableCell className="text-right">$350.00</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
