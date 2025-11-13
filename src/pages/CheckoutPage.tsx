// import { useState, useEffect } from "react";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm } from "react-hook-form";
// import * as z from "zod";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { Separator } from "@/components/ui/separator";
// import { Badge } from "@/components/ui/badge";
// import { Progress } from "@/components/ui/progress";
// import {
//   CheckCircle2,
//   CreditCard,
//   Truck,
//   MapPin,
//   Phone,
//   Mail,
//   User,
//   Package,
//   Clock,
//   ArrowRight,
// } from "lucide-react";
// import { useCartStore } from "@/stores/useCartStore";
// import { toast } from "sonner";

// // Form validation schema
// const checkoutFormSchema = z.object({
//   firstName: z.string().min(2, "First name must be at least 2 characters"),
//   lastName: z.string().min(2, "Last name must be at least 2 characters"),
//   email: z.string().email("Invalid email address"),
//   phone: z.string().min(10, "Phone number must be at least 10 digits"),
//   address: z.string().min(10, "Address must be at least 10 characters"),
//   city: z.string().min(2, "City is required"),
//   state: z.string().min(2, "State/Province is required"),
//   zipCode: z.string().min(4, "ZIP/Postal code is required"),
//   country: z.string().min(2, "Country is required"),
//   paymentMethod: z.enum(["card", "cash"], {
//     required_error: "Please select a payment method",
//   }),
//   cardNumber: z.string().optional(),
//   cardName: z.string().optional(),
//   cardExpiry: z.string().optional(),
//   cardCVV: z.string().optional(),
// });

// type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;

// export default function CheckoutPage() {
//   const { items, getTotalPrice, clearCart } = useCartStore();
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [showSuccessDialog, setShowSuccessDialog] = useState(false);
//   const [countdown, setCountdown] = useState(10);

//   const subtotal = getTotalPrice();
//   const shipping = 50;
//   const tax = subtotal * 0.14;
//   const total = subtotal + shipping + tax;

//   const form = useForm<CheckoutFormValues>({
//     resolver: zodResolver(checkoutFormSchema),
//     defaultValues: {
//       firstName: "",
//       lastName: "",
//       email: "",
//       phone: "",
//       address: "",
//       city: "",
//       state: "",
//       zipCode: "",
//       country: "Egypt",
//       paymentMethod: "cash",
//     },
//   });

//   const paymentMethod = form.watch("paymentMethod");

//   // Countdown timer
//   useEffect(() => {
//     if (showSuccessDialog && countdown > 0) {
//       const timer = setTimeout(() => {
//         setCountdown(countdown - 1);
//       }, 1000);
//       return () => clearTimeout(timer);
//     } else if (showSuccessDialog && countdown === 0) {
//       window.location.href = "/";
//     }
//   }, [showSuccessDialog, countdown]);

//   // Redirect if cart is empty
//   useEffect(() => {
//     if (items.length === 0 && !showSuccessDialog) {
//       toast.error("Your cart is empty");
//       setTimeout(() => {
//         window.location.href = "/";
//       }, 2000);
//     }
//   }, [items, showSuccessDialog]);

//   const onSubmit = async (data: CheckoutFormValues) => {
//     setIsProcessing(true);

//     // Show processing toast
//     toast.loading("Processing your order...", { id: "processing" });

//     // Simulate processing
//     await new Promise((resolve) => setTimeout(resolve, 2000));

//     // Dismiss processing toast
//     toast.dismiss("processing");

//     // Show success toast
//     toast.success("Order placed successfully!", {
//       description: "You will receive a confirmation email shortly.",
//       duration: 5000,
//     });

//     console.log("Order data:", data);

//     // Clear cart and show success dialog
//     clearCart();
//     setIsProcessing(false);
//     setShowSuccessDialog(true);
//   };

//   const progressPercentage = ((10 - countdown) / 10) * 100;

//   if (items.length === 0 && !showSuccessDialog) {
//     return null;
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">Checkout</h1>
//           <p className="text-gray-600">
//             Complete your order by filling in the details below
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Left Column - Forms */}
//           <div className="lg:col-span-2 space-y-6">
//             <Form {...form}>
//               <form
//                 onSubmit={form.handleSubmit(onSubmit)}
//                 className="space-y-6"
//               >
//                 {/* Personal Information */}
//                 <Card>
//                   <CardHeader>
//                     <CardTitle className="flex items-center gap-2">
//                       <User className="w-5 h-5" />
//                       Personal Information
//                     </CardTitle>
//                     <CardDescription>
//                       Enter your contact details
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent className="space-y-4">
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                       <FormField
//                         control={form.control}
//                         name="firstName"
//                         render={({ field }) => (
//                           <FormItem>
//                             <FormLabel>First Name</FormLabel>
//                             <FormControl>
//                               <Input placeholder="John" {...field} />
//                             </FormControl>
//                             <FormMessage />
//                           </FormItem>
//                         )}
//                       />
//                       <FormField
//                         control={form.control}
//                         name="lastName"
//                         render={({ field }) => (
//                           <FormItem>
//                             <FormLabel>Last Name</FormLabel>
//                             <FormControl>
//                               <Input placeholder="Doe" {...field} />
//                             </FormControl>
//                             <FormMessage />
//                           </FormItem>
//                         )}
//                       />
//                     </div>

//                     <FormField
//                       control={form.control}
//                       name="email"
//                       render={({ field }) => (
//                         <FormItem>
//                           <FormLabel>Email</FormLabel>
//                           <FormControl>
//                             <div className="relative">
//                               <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
//                               <Input
//                                 placeholder="john.doe@example.com"
//                                 className="pl-10"
//                                 {...field}
//                               />
//                             </div>
//                           </FormControl>
//                           <FormMessage />
//                         </FormItem>
//                       )}
//                     />

//                     <FormField
//                       control={form.control}
//                       name="phone"
//                       render={({ field }) => (
//                         <FormItem>
//                           <FormLabel>Phone Number</FormLabel>
//                           <FormControl>
//                             <div className="relative">
//                               <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
//                               <Input
//                                 placeholder="+20 123 456 7890"
//                                 className="pl-10"
//                                 {...field}
//                               />
//                             </div>
//                           </FormControl>
//                           <FormMessage />
//                         </FormItem>
//                       )}
//                     />
//                   </CardContent>
//                 </Card>

//                 {/* Shipping Address */}
//                 <Card>
//                   <CardHeader>
//                     <CardTitle className="flex items-center gap-2">
//                       <MapPin className="w-5 h-5" />
//                       Shipping Address
//                     </CardTitle>
//                     <CardDescription>
//                       Where should we deliver your order?
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent className="space-y-4">
//                     <FormField
//                       control={form.control}
//                       name="address"
//                       render={({ field }) => (
//                         <FormItem>
//                           <FormLabel>Street Address</FormLabel>
//                           <FormControl>
//                             <Input
//                               placeholder="123 Main Street, Apt 4B"
//                               {...field}
//                             />
//                           </FormControl>
//                           <FormMessage />
//                         </FormItem>
//                       )}
//                     />

//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                       <FormField
//                         control={form.control}
//                         name="city"
//                         render={({ field }) => (
//                           <FormItem>
//                             <FormLabel>City</FormLabel>
//                             <FormControl>
//                               <Input placeholder="Cairo" {...field} />
//                             </FormControl>
//                             <FormMessage />
//                           </FormItem>
//                         )}
//                       />
//                       <FormField
//                         control={form.control}
//                         name="state"
//                         render={({ field }) => (
//                           <FormItem>
//                             <FormLabel>State/Province</FormLabel>
//                             <FormControl>
//                               <Input
//                                 placeholder="Cairo Governorate"
//                                 {...field}
//                               />
//                             </FormControl>
//                             <FormMessage />
//                           </FormItem>
//                         )}
//                       />
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                       <FormField
//                         control={form.control}
//                         name="zipCode"
//                         render={({ field }) => (
//                           <FormItem>
//                             <FormLabel>ZIP/Postal Code</FormLabel>
//                             <FormControl>
//                               <Input placeholder="11511" {...field} />
//                             </FormControl>
//                             <FormMessage />
//                           </FormItem>
//                         )}
//                       />
//                       <FormField
//                         control={form.control}
//                         name="country"
//                         render={({ field }) => (
//                           <FormItem>
//                             <FormLabel>Country</FormLabel>
//                             <Select
//                               onValueChange={field.onChange}
//                               defaultValue={field.value}
//                             >
//                               <FormControl>
//                                 <SelectTrigger>
//                                   <SelectValue placeholder="Select country" />
//                                 </SelectTrigger>
//                               </FormControl>
//                               <SelectContent>
//                                 <SelectItem value="Egypt">Egypt</SelectItem>
//                                 <SelectItem value="Saudi Arabia">
//                                   Saudi Arabia
//                                 </SelectItem>
//                                 <SelectItem value="UAE">UAE</SelectItem>
//                                 <SelectItem value="Jordan">Jordan</SelectItem>
//                               </SelectContent>
//                             </Select>
//                             <FormMessage />
//                           </FormItem>
//                         )}
//                       />
//                     </div>
//                   </CardContent>
//                 </Card>

//                 {/* Payment Method */}
//                 <Card>
//                   <CardHeader>
//                     <CardTitle className="flex items-center gap-2">
//                       <CreditCard className="w-5 h-5" />
//                       Payment Method
//                     </CardTitle>
//                     <CardDescription>
//                       Choose how you'd like to pay
//                     </CardDescription>
//                   </CardHeader>
//                   <CardContent className="space-y-4">
//                     <FormField
//                       control={form.control}
//                       name="paymentMethod"
//                       render={({ field }) => (
//                         <FormItem>
//                           <FormControl>
//                             <RadioGroup
//                               onValueChange={field.onChange}
//                               defaultValue={field.value}
//                               className="space-y-3"
//                             >
//                               <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-gray-50 transition-colors">
//                                 <RadioGroupItem value="cash" id="cash" />
//                                 <label
//                                   htmlFor="cash"
//                                   className="flex-1 cursor-pointer"
//                                 >
//                                   <div className="flex items-center justify-between">
//                                     <div className="flex items-center gap-3">
//                                       <Truck className="w-5 h-5 text-gray-600" />
//                                       <div>
//                                         <p className="font-medium">
//                                           Cash on Delivery
//                                         </p>
//                                         <p className="text-sm text-gray-500">
//                                           Pay when you receive your order
//                                         </p>
//                                       </div>
//                                     </div>
//                                     <Badge variant="secondary">Popular</Badge>
//                                   </div>
//                                 </label>
//                               </div>

//                               <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-gray-50 transition-colors">
//                                 <RadioGroupItem value="card" id="card" />
//                                 <label
//                                   htmlFor="card"
//                                   className="flex-1 cursor-pointer"
//                                 >
//                                   <div className="flex items-center gap-3">
//                                     <CreditCard className="w-5 h-5 text-gray-600" />
//                                     <div>
//                                       <p className="font-medium">
//                                         Credit/Debit Card
//                                       </p>
//                                       <p className="text-sm text-gray-500">
//                                         Pay securely with your card
//                                       </p>
//                                     </div>
//                                   </div>
//                                 </label>
//                               </div>
//                             </RadioGroup>
//                           </FormControl>
//                           <FormMessage />
//                         </FormItem>
//                       )}
//                     />

//                     {paymentMethod === "card" && (
//                       <div className="space-y-4 pt-4 border-t">
//                         <FormField
//                           control={form.control}
//                           name="cardNumber"
//                           render={({ field }) => (
//                             <FormItem>
//                               <FormLabel>Card Number</FormLabel>
//                               <FormControl>
//                                 <Input
//                                   placeholder="1234 5678 9012 3456"
//                                   maxLength={19}
//                                   {...field}
//                                 />
//                               </FormControl>
//                               <FormMessage />
//                             </FormItem>
//                           )}
//                         />

//                         <FormField
//                           control={form.control}
//                           name="cardName"
//                           render={({ field }) => (
//                             <FormItem>
//                               <FormLabel>Cardholder Name</FormLabel>
//                               <FormControl>
//                                 <Input placeholder="John Doe" {...field} />
//                               </FormControl>
//                               <FormMessage />
//                             </FormItem>
//                           )}
//                         />

//                         <div className="grid grid-cols-2 gap-4">
//                           <FormField
//                             control={form.control}
//                             name="cardExpiry"
//                             render={({ field }) => (
//                               <FormItem>
//                                 <FormLabel>Expiry Date</FormLabel>
//                                 <FormControl>
//                                   <Input placeholder="MM/YY" {...field} />
//                                 </FormControl>
//                                 <FormMessage />
//                               </FormItem>
//                             )}
//                           />

//                           <FormField
//                             control={form.control}
//                             name="cardCVV"
//                             render={({ field }) => (
//                               <FormItem>
//                                 <FormLabel>CVV</FormLabel>
//                                 <FormControl>
//                                   <Input
//                                     placeholder="123"
//                                     maxLength={3}
//                                     {...field}
//                                   />
//                                 </FormControl>
//                                 <FormMessage />
//                               </FormItem>
//                             )}
//                           />
//                         </div>
//                       </div>
//                     )}
//                   </CardContent>
//                 </Card>

//                 {/* Submit Button - Mobile */}
//                 <div className="lg:hidden">
//                   <Button
//                     type="submit"
//                     className="w-full h-12 text-lg"
//                     disabled={isProcessing}
//                   >
//                     {isProcessing ? (
//                       <span className="flex items-center gap-2">
//                         <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                         Processing...
//                       </span>
//                     ) : (
//                       <span className="flex items-center gap-2">
//                         Place Order - EGP {total.toFixed(2)}
//                         <ArrowRight className="w-5 h-5" />
//                       </span>
//                     )}
//                   </Button>
//                 </div>
//               </form>
//             </Form>
//           </div>

//           {/* Right Column - Order Summary */}
//           <div className="lg:col-span-1">
//             <div className="sticky top-8 space-y-6">
//               <Card>
//                 <CardHeader>
//                   <CardTitle className="flex items-center gap-2">
//                     <Package className="w-5 h-5" />
//                     Order Summary
//                   </CardTitle>
//                   <CardDescription>
//                     {items.length} {items.length === 1 ? "item" : "items"} in
//                     your cart
//                   </CardDescription>
//                 </CardHeader>
//                 <CardContent className="space-y-4">
//                   <div className="space-y-3 max-h-64 overflow-y-auto">
//                     {items.map((item) => (
//                       <div
//                         key={item.id}
//                         className="flex gap-3 pb-3 border-b last:border-0"
//                       >
//                         <img
//                           src={item.image}
//                           alt={item.name}
//                           className="w-16 h-16 object-cover rounded-md flex-shrink-0"
//                         />
//                         <div className="flex-1 min-w-0">
//                           <p className="text-sm font-medium line-clamp-2">
//                             {item.name}
//                           </p>
//                           {item.selectedColor && (
//                             <p className="text-xs text-gray-500">
//                               {item.selectedColor}
//                             </p>
//                           )}
//                           <div className="flex items-center justify-between mt-1">
//                             <span className="text-sm text-gray-500">
//                               Qty: {item.quantity}
//                             </span>
//                             <span className="text-sm font-semibold">
//                               EGP {(item.price * item.quantity).toFixed(2)}
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>

//                   <Separator />

//                   <div className="space-y-2 text-sm">
//                     <div className="flex justify-between">
//                       <span className="text-gray-600">Subtotal</span>
//                       <span className="font-medium">
//                         EGP {subtotal.toFixed(2)}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-600">Shipping</span>
//                       <span className="font-medium">
//                         EGP {shipping.toFixed(2)}
//                       </span>
//                     </div>
//                     <div className="flex justify-between">
//                       <span className="text-gray-600">Tax (14%)</span>
//                       <span className="font-medium">EGP {tax.toFixed(2)}</span>
//                     </div>
//                   </div>

//                   <Separator />

//                   <div className="flex justify-between items-center text-lg font-bold">
//                     <span>Total</span>
//                     <span className="text-blue-600">
//                       EGP {total.toFixed(2)}
//                     </span>
//                   </div>

//                   <div className="bg-blue-50 rounded-lg p-4 space-y-2">
//                     <div className="flex items-center gap-2 text-blue-900">
//                       <Truck className="w-4 h-4" />
//                       <p className="text-sm font-medium">Free Delivery</p>
//                     </div>
//                     <p className="text-xs text-blue-700">
//                       Expected delivery in 3-5 business days
//                     </p>
//                   </div>
//                 </CardContent>
//                 <CardFooter className="hidden lg:block">
//                   <Button
//                     type="submit"
//                     onClick={form.handleSubmit(onSubmit)}
//                     className="w-full h-12 text-base"
//                     disabled={isProcessing}
//                   >
//                     {isProcessing ? (
//                       <span className="flex items-center gap-2">
//                         <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                         Processing...
//                       </span>
//                     ) : (
//                       <span className="flex items-center gap-2">
//                         Place Order
//                         <ArrowRight className="w-5 h-5" />
//                       </span>
//                     )}
//                   </Button>
//                 </CardFooter>
//               </Card>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Success Dialog with Timer */}
//       <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
//         <DialogContent className="sm:max-w-md">
//           <DialogHeader>
//             <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
//               <CheckCircle2 className="w-10 h-10 text-green-600" />
//             </div>
//             <DialogTitle className="text-center text-2xl">
//               Order Placed Successfully!
//             </DialogTitle>
//             <DialogDescription className="text-center">
//               Thank you for your purchase. Your order has been confirmed and
//               will be processed shortly.
//             </DialogDescription>
//           </DialogHeader>

//           <div className="space-y-4 py-4">
//             <div className="bg-gray-50 rounded-lg p-4 space-y-2">
//               <div className="flex justify-between text-sm">
//                 <span className="text-gray-600">Order Number:</span>
//                 <span className="font-semibold">
//                   #{Math.random().toString(36).substr(2, 9).toUpperCase()}
//                 </span>
//               </div>
//               <div className="flex justify-between text-sm">
//                 <span className="text-gray-600">Total Amount:</span>
//                 <span className="font-semibold">EGP {total.toFixed(2)}</span>
//               </div>
//               <div className="flex justify-between text-sm">
//                 <span className="text-gray-600">Payment Method:</span>
//                 <span className="font-semibold capitalize">
//                   {paymentMethod === "cash" ? "Cash on Delivery" : "Card"}
//                 </span>
//               </div>
//             </div>

//             <Separator />

//             <div className="text-center space-y-3">
//               <div className="flex items-center justify-center gap-2 text-gray-600">
//                 <Clock className="w-4 h-4" />
//                 <p className="text-sm">
//                   Redirecting to homepage in{" "}
//                   <span className="font-bold text-blue-600">{countdown}</span>{" "}
//                   seconds
//                 </p>
//               </div>
//               <Progress value={progressPercentage} className="h-2" />
//             </div>

//             <Button
//               className="w-full"
//               onClick={() => (window.location.href = "/")}
//             >
//               Go to Homepage Now
//             </Button>
//           </div>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }
