import { useQuery, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useLocation, Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Incident } from "@shared/schema";
import { 
  Siren, 
  ArrowLeft, 
  Eye, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  XCircle,
  MapPin,
  Calendar,
  User,
  RefreshCw
} from "lucide-react";
import { format } from "date-fns";

type IncidentStatus = "reported" | "acknowledged" | "in_progress" | "resolved";

const statusConfig: Record<IncidentStatus, { label: string; color: string; icon: typeof AlertTriangle }> = {
  reported: { label: "Reported", color: "bg-red-500", icon: AlertTriangle },
  acknowledged: { label: "Acknowledged", color: "bg-yellow-500", icon: Clock },
  in_progress: { label: "In Progress", color: "bg-blue-500", icon: RefreshCw },
  resolved: { label: "Resolved", color: "bg-green-500", icon: CheckCircle },
};

const severityConfig: Record<string, { label: string; color: string }> = {
  low: { label: "Low", color: "bg-gray-500" },
  medium: { label: "Medium", color: "bg-orange-500" },
  high: { label: "High", color: "bg-red-600" },
};

const typeConfig: Record<string, { label: string; emoji: string }> = {
  medical: { label: "Medical", emoji: "🏥" },
  fire: { label: "Fire", emoji: "🔥" },
  crime: { label: "Crime", emoji: "🚔" },
  accident: { label: "Accident", emoji: "🚗" },
};

export default function AuthorityDashboard() {
  const [, navigate] = useLocation();
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [showStatusDialog, setShowStatusDialog] = useState(false);
  const [newStatus, setNewStatus] = useState<IncidentStatus>("acknowledged");
  const { toast } = useToast();

  const { data: incidents = [], isLoading, refetch } = useQuery<Incident[]>({
    queryKey: ["/api/incidents"],
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      return apiRequest("PATCH", `/api/incidents/${id}/status`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/incidents"] });
      queryClient.invalidateQueries({ queryKey: ["/api/incidents/active"] });
      toast({
        title: "Status Updated",
        description: "Incident status has been updated successfully.",
      });
    },
    onError: () => {
      // Silently fail to prevent error spam
    },
  });

  const handleStatusChange = (incident: Incident, status: IncidentStatus) => {
    updateStatusMutation.mutate({ id: incident.id, status });
  };

  const activeIncidents = incidents.filter((i) => i.status !== "resolved");
  const resolvedIncidents = incidents.filter((i) => i.status === "resolved");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-2 border-red-600 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Link href="/">
                <Button variant="ghost" size="sm" className="mr-2" data-testid="button-back-home">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div className="bg-red-600 p-2 rounded-lg">
                <Siren className="text-white h-5 w-5" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Authority Dashboard</h1>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => refetch()}
              data-testid="button-refresh"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Incidents</p>
                  <p className="text-3xl font-bold" data-testid="text-total-incidents">{incidents.length}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <AlertTriangle className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Active</p>
                  <p className="text-3xl font-bold text-red-600" data-testid="text-active-incidents">{activeIncidents.length}</p>
                </div>
                <div className="bg-red-100 p-3 rounded-full">
                  <XCircle className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">In Progress</p>
                  <p className="text-3xl font-bold text-blue-600" data-testid="text-inprogress-incidents">
                    {incidents.filter((i) => i.status === "in_progress").length}
                  </p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <RefreshCw className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Resolved</p>
                  <p className="text-3xl font-bold text-green-600" data-testid="text-resolved-incidents">{resolvedIncidents.length}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Incidents Table */}
        <Card>
          <CardHeader>
            <CardTitle>Reported Incidents</CardTitle>
            <CardDescription>
              Review and manage all reported incidents. Update status to track progress.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : incidents.length === 0 ? (
              <div className="text-center py-12">
                <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No incidents reported yet</p>
                <p className="text-gray-400 text-sm mt-2">Incidents will appear here when reported</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[80px]">ID</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Reported</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {incidents.map((incident) => {
                    const status = statusConfig[incident.status as IncidentStatus] || statusConfig.reported;
                    const severity = severityConfig[incident.severity] || severityConfig.medium;
                    const type = typeConfig[incident.type] || { label: incident.type, emoji: "📋" };
                    const StatusIcon = status.icon;

                    return (
                      <TableRow key={incident.id} data-testid={`row-incident-${incident.id}`}>
                        <TableCell className="font-medium">#{incident.id}</TableCell>
                        <TableCell>
                          <span className="flex items-center gap-2">
                            <span>{type.emoji}</span>
                            <span>{type.label}</span>
                          </span>
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate">
                          {incident.description || "No description"}
                        </TableCell>
                        <TableCell>
                          <span className="flex items-center gap-1 text-sm text-gray-500">
                            <MapPin className="h-3 w-3" />
                            {incident.address && incident.address !== "Unknown location" 
                              ? incident.address 
                              : `${Number(incident.latitude).toFixed(4)}, ${Number(incident.longitude).toFixed(4)}`}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge className={`${severity.color} text-white`}>
                            {severity.label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={`${status.color} text-white flex items-center gap-1 w-fit`}>
                            <StatusIcon className="h-3 w-3" />
                            {status.label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <span className="flex items-center gap-1 text-sm text-gray-500">
                            <Calendar className="h-3 w-3" />
                            {incident.createdAt ? format(new Date(incident.createdAt), "MMM d, HH:mm") : "N/A"}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => navigate(`/incident/${incident.id}`)}
                              data-testid={`button-view-${incident.id}`}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            {incident.status !== "resolved" && (
                              <Select
                                value={incident.status}
                                onValueChange={(value) => handleStatusChange(incident, value as IncidentStatus)}
                                disabled={updateStatusMutation.isPending}
                              >
                                <SelectTrigger className="w-[140px]" data-testid={`select-status-${incident.id}`}>
                                  <SelectValue placeholder="Update Status" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="reported">Reported</SelectItem>
                                  <SelectItem value="acknowledged">Acknowledged</SelectItem>
                                  <SelectItem value="in_progress">In Progress</SelectItem>
                                  <SelectItem value="resolved">Resolved</SelectItem>
                                </SelectContent>
                              </Select>
                            )}
                            {incident.status === "resolved" && (
                              <Badge variant="outline" className="text-green-600 border-green-600">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Closed
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </main>

    </div>
  );
}
