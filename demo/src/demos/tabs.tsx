import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ui/elements/core/tabs";

export default function TabsDemo() {
  return (
    <Tabs defaultValue="one" className="grid gap-4">
      <TabsList>
        <TabsTrigger value="one">One</TabsTrigger>
        <TabsTrigger value="two">Two</TabsTrigger>
      </TabsList>
      <TabsContent value="one">First tab</TabsContent>
      <TabsContent value="two">Second tab</TabsContent>
    </Tabs>
  );
}
