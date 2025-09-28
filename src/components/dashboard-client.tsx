"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import type { Contact } from "@/types";
import { formatDistanceToNow } from "date-fns";
import { Loader2, PlusCircle, Users } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  contactNumber: z
    .string()
    .min(5, { message: "Contact number seems too short." })
    .regex(/^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/, {
      message: "Please enter a valid phone number.",
    }),
});

export function DashboardClient() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      contactNumber: "",
    },
  });

  const isLoading = form.formState.isSubmitting;

  function onSubmit(values: z.infer<typeof contactSchema>) {
    return new Promise(resolve => {
        setTimeout(() => {
            const newContact: Contact = {
                id: crypto.randomUUID(),
                ...values,
                createdAt: new Date(),
            };

            setContacts((prevContacts) => [newContact, ...prevContacts]);
            toast({
                title: "Success!",
                description: `${values.name} has been added to your contacts.`,
            });
            form.reset();
            resolve(null);
        }, 500); // Simulate network delay
    });
  }

  return (
    <div className="container mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PlusCircle className="h-6 w-6" /> Add New Contact
              </CardTitle>
              <CardDescription>
                Enter customer details below.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Customer Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="contactNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Contact Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+1 (555) 123-4567" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={isLoading}>
                    {isLoading && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    Submit Contact
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-6 w-6" /> Recent Contacts
              </CardTitle>
              <CardDescription>
                Your most recently added contacts.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[60vh] pr-4">
                {contacts.length > 0 ? (
                  <div className="space-y-4">
                    {contacts.map((contact, index) => (
                      <div key={contact.id} className="animate-in fade-in-0 slide-in-from-top-4 duration-500">
                        <Card className="overflow-hidden">
                            <CardContent className="p-4">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <p className="font-semibold text-foreground">{contact.name}</p>
                                        <p className="text-sm text-muted-foreground">{contact.contactNumber}</p>
                                    </div>
                                    <p className="flex-shrink-0 text-xs text-muted-foreground">
                                        {formatDistanceToNow(contact.createdAt, { addSuffix: true })}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                        {index < contacts.length - 1 && <Separator className="my-4" />}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex h-40 flex-col items-center justify-center rounded-lg border-2 border-dashed border-border text-center">
                    <p className="text-lg font-medium text-muted-foreground">
                      No contacts yet.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Add a new contact using the form.
                    </p>
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
