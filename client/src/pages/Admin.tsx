import { useState } from "react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Trash2, Edit, Save, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

// Types
type Idea = {
  id: number;
  title: string;
  category: string;
  roi: number;
  cost: "Low" | "Medium" | "High";
};

// Mock Initial Data - SYNCED WITH BUDGET RECOMMENDATIONS
const INITIAL_IDEAS: Idea[] = [
  { id: 1, title: "Kitchen Cabinet Refinishing", category: "Interior", roi: 90, cost: "Low" },
  { id: 2, title: "LED Lighting Upgrade", category: "Energy", roi: 85, cost: "Low" },
  { id: 3, title: "Balcony / Indoor Garden", category: "Decor", roi: 75, cost: "Low" },
  { id: 4, title: "Accent Wall (Texture Paint)", category: "Interior", roi: 95, cost: "Low" },
  { id: 5, title: "Bathroom Fixture Update", category: "Interior", roi: 80, cost: "Low" },
];

export default function Admin() {
  const [ideas, setIdeas] = useState<Idea[]>(INITIAL_IDEAS);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const [newIdea, setNewIdea] = useState<Partial<Idea>>({
    title: "",
    category: "Interior",
    roi: 0,
    cost: "Medium"
  });

  const handleDelete = (id: number) => {
    setIdeas(ideas.filter(i => i.id !== id));
    toast({
      title: "Idea Deleted",
      description: "The improvement idea has been removed.",
    });
  };

  const handleAdd = () => {
    if (!newIdea.title || !newIdea.roi) return;
    
    const idea: Idea = {
      id: Date.now(),
      title: newIdea.title,
      category: newIdea.category as string,
      roi: Number(newIdea.roi),
      cost: newIdea.cost as "Low" | "Medium" | "High"
    };

    setIdeas([...ideas, idea]);
    setIsAddDialogOpen(false);
    setNewIdea({ title: "", category: "Interior", roi: 0, cost: "Medium" }); // Reset
    toast({
      title: "Idea Added",
      description: "New improvement idea added to the database.",
    });
  };

  const filteredIdeas = ideas.filter(idea => 
    idea.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    idea.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto py-12 px-4 min-h-[80vh]">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-2xl font-serif font-bold">Admin Dashboard</CardTitle>
            <CardDescription>Manage improvement ideas and ROI data.</CardDescription>
          </div>
          
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary text-primary-foreground">
                <Plus className="w-4 h-4 mr-2" /> Add New Idea
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Improvement Idea</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title">Title</Label>
                  <Input 
                    id="title" 
                    value={newIdea.title} 
                    onChange={(e) => setNewIdea({...newIdea, title: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Category</Label>
                    <Select 
                      value={newIdea.category} 
                      onValueChange={(v) => setNewIdea({...newIdea, category: v})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Interior">Interior</SelectItem>
                        <SelectItem value="Exterior">Exterior</SelectItem>
                        <SelectItem value="Energy">Energy</SelectItem>
                        <SelectItem value="Smart Home">Smart Home</SelectItem>
                        <SelectItem value="Decor">Decor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label>ROI (%)</Label>
                    <Input 
                      type="number" 
                      value={newIdea.roi} 
                      onChange={(e) => setNewIdea({...newIdea, roi: Number(e.target.value)})}
                    />
                  </div>
                </div>
                 <div className="grid gap-2">
                    <Label>Cost Estimate</Label>
                    <Select 
                      value={newIdea.cost} 
                      onValueChange={(v) => setNewIdea({...newIdea, cost: v as any})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Low">Low (₹)</SelectItem>
                        <SelectItem value="Medium">Medium (₹₹)</SelectItem>
                        <SelectItem value="High">High (₹₹₹)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleAdd}>Save Idea</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <div className="flex items-center py-4">
            <Input
              placeholder="Search ideas..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="max-w-sm"
            />
          </div>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>ROI</TableHead>
                  <TableHead>Cost</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredIdeas.length > 0 ? (
                  filteredIdeas.map((idea) => (
                    <TableRow key={idea.id}>
                      <TableCell className="font-medium">{idea.title}</TableCell>
                      <TableCell>{idea.category}</TableCell>
                      <TableCell>
                        <span className={`font-bold ${
                          idea.roi >= 100 ? "text-green-600" : "text-blue-600"
                        }`}>
                          {idea.roi}%
                        </span>
                      </TableCell>
                      <TableCell>{idea.cost}</TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-destructive hover:text-destructive/90 hover:bg-destructive/10"
                          onClick={() => handleDelete(idea.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                      No results found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
