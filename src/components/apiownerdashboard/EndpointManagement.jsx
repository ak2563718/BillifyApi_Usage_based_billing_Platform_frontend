import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Plus, Edit, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Switch } from "../ui/switch";
import { useDispatch, useSelector } from "react-redux";
import { addapis, deleteapis, editapis, ownerapis } from "@/redux/Action/apiAction";
import AddApi from "./AddApi";
import { toast } from "react-toastify";

export default function EndpointManagement() {
  const [open, setOpen] = useState(false)
  const dispatch = useDispatch();
  const { api, apimessage, apierror, apiloading } = useSelector((state)=>state.api)
  
  useEffect(()=>{
    dispatch(ownerapis())
  },[apiloading])

  const [endpoints, setEndpoints] = useState([
    {
      id: "1",
      path: "/api/users",
      method: "GET",
      description: "Retrieve user information",
      pricePerRequest: 0.002,
      rateLimit: 1000,
      isActive: true,
      category: "Users",
    },
  ]);
  const [ editApi, setEditApi] = useState(false)
  const [ editId, setEditId] = useState('')
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingEndpoint, setEditingEndpoint] = useState(null);

  const [formData, setFormData] = useState({
    path: "",
    method: "GET",
    description: "",
    pricePerRequest: 0.001,
    rateLimit: 1000,
    category: "General",
  });

  const handleAddEndpoint = () => {
    const newEndpoint = {
      id: Date.now().toString(),
      ...formData,
      isActive: true,
    };
    setEndpoints([...endpoints, newEndpoint]);
    setIsDialogOpen(false);
    resetForm();
  };

  const handleUpdateEndpoint = () => {
    if (editingEndpoint) {
      setEndpoints(
        endpoints.map((ep) =>
          ep.id === editingEndpoint.id ? { ...editingEndpoint, ...formData } : ep
        )
      );
      setIsDialogOpen(false);
      setEditingEndpoint(null);
      resetForm();
    }
  };

  const handleDeleteEndpoint = (id) => {
    if (confirm("Are you sure you want to delete this endpoint?")) {
      setEndpoints(endpoints.filter((ep) => ep.id !== id));
    }
  };

  const toggleEndpointStatus = (id) => {
    setEndpoints(
      endpoints.map((ep) =>
        ep.id === id ? { ...ep, isActive: !ep.isActive } : ep
      )
    );
  };

  const resetForm = () => {
    setFormData({
      path: "",
      method: "GET",
      description: "",
      pricePerRequest: 0.001,
      rateLimit: 1000,
      category: "General",
    });
  };

  const openEditDialog = (endpoint) => {
    setEditingEndpoint(endpoint);
    setFormData({
      path: endpoint.path,
      method: endpoint.method,
      description: endpoint.description,
      pricePerRequest: endpoint.pricePerRequest,
      rateLimit: endpoint.rateLimit,
      category: endpoint.category,
    });
    setIsDialogOpen(true);
  };

  const getMethodBadge = (method) => {
    const colors = {
      GET: "bg-blue-100 text-blue-800",
      POST: "bg-green-100 text-green-800",
      PUT: "bg-orange-100 text-orange-800",
      DELETE: "bg-red-100 text-red-800",
      PATCH: "bg-purple-100 text-purple-800",
    };
    return <Badge className={`${colors[method]} hover:${colors[method]}`}>{method}</Badge>;
  };

  const handleAddapi =(data)=>{
    try {
       dispatch(addapis(data))
       toast.success('Api Added successfully')
    } catch (error) {
       toast.error('Something went wrong,Try again later.!')
    }
   
  }

  const handleEditapi = (data)=>{
     console.log("edit data in parent", { id: editId, form: data });
    
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-semibold">API Endpoints</h2>

      <Button onClick={() => { 
        setOpen(true)
       }}>
        <Plus className="w-4 h-4 mr-2" />
        Add Endpoint
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>All Endpoints ({api.length})</CardTitle>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Endpoint</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {Array.isArray(api) &&  api.map((endpoint) => (
                <TableRow key={endpoint.id}>
                  <TableCell>{endpoint.endPoint}</TableCell>
                  <TableCell>{getMethodBadge(endpoint.method)}</TableCell>
                  <TableCell>
                    <Switch
                      checked={endpoint.isActive}
                      onCheckedChange={() => toggleEndpointStatus(endpoint.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <Button onClick={() => {
                      setEditApi(true)
                      setEditId(endpoint._id) 
                    }
                    }>
                      <Edit />
                    </Button>
                    <Button onClick={() =>{
                      try {
                        if(confirm('Are you sure want to Delete')){
                           dispatch(deleteapis(endpoint._id))
                         toast.success('Api Deleted successfully')
                        }
                      } catch (error) {
                         toast.error('Something,went wrong')
                      }
                    }}>
                      <Trash2 />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      {open && <AddApi name='Add' isOpen={open} onClose={()=>setOpen(false)} onSubmit={handleAddapi}/>}
      {editApi && <AddApi name='Edit' isOpen={editApi} onClose={()=>setEditApi(false)} onSubmit={handleEditapi}/>}

    </div>
  );
}