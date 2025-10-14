"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  BarChart3,
  Calendar,
  DollarSign,
  Download,
  FileText,
  Loader2,
  Phone,
  Sparkles,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";

interface FormData {
  name: string;
  phone: string;
  email: string;
  nbfcName: string;
  originalAmount: string;
  outstandingAmount: string;
  emiDueDate: string;
  lastPaymentDate: string;
  lastPaymentAmount: string;
  loanType: string;
}

interface TranscriptItem {
  id: string;
  type: string;
  role: "assistant" | "user";
  content: string[];
  interrupted: boolean;
}

interface TranscriptData {
  items: TranscriptItem[];
}

interface OutcomeData {
  if_the_user_promised_to_pay_then_what_was_the_amount?: string;
  if_the_user_promised_to_pay_then_what_was_the_date_in_yyyymmdd_hhmm_format?: string;
  does_the_user_promised_to_pay?: string;
  what_was_the_summary_of_the_conversation?: string;
  [key: string]: unknown;
}

// Helper to create date offset
const getDateOffset = (days: number) => 
  new Date(Date.now() - days * 864e5).toISOString().split("T")[0];

// Loan types for random generation
const LOAN_TYPES = ["Personal Loan", "Smartphone EMI", "2-Wheeler Loan", "Business Loan", "Home Loan", "Car Loan"] as const;

// Reusable form field component
const FormField = ({ id, label, value, onChange, placeholder = "", type = "text", required = false }: {
  id: string; label: string; value: string; onChange: (val: string) => void;
  placeholder?: string; type?: string; required?: boolean;
}) => (
  <div className="space-y-2">
    <Label htmlFor={id} className="text-sm font-semibold text-gray-700">
      {label} {required && "*"}
    </Label>
    <Input
      id={id}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="h-12 border-gray-200 focus:ring-2 focus:ring-blue-500 rounded-lg"
    />
  </div>
);

export default function DebtCollectionDashboard() {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL
  const BLOB_STORAGE_URL = process.env.NEXT_PUBLIC_BLOB_STORAGE_URL

  // Validate environment variables
  useEffect(() => {
    if (!API_BASE_URL) {
      console.error("NEXT_PUBLIC_API_BASE_URL is not defined");
    }
    if (!BLOB_STORAGE_URL) {
      console.error("NEXT_PUBLIC_BLOB_STORAGE_URL is not defined");
    }
  }, [API_BASE_URL, BLOB_STORAGE_URL]);

  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    nbfcName: "",
    originalAmount: "",
    outstandingAmount: "",
    emiDueDate: "",
    lastPaymentDate: "",
    lastPaymentAmount: "",
    loanType: "",
  });

  const [isCallActive, setIsCallActive] = useState(false);
  const [isOngoingCall, setIsOngoingCall] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSystemReady, setIsSystemReady] = useState(true);
  const [dpd, setDpd] = useState<number>(0);
  const [roomName, setRoomName] = useState("");

  const [recordingUrl, setRecordingUrl] = useState("");
  const [transcriptData, setTranscriptData] = useState<TranscriptData | null>(
    null
  );
  const [outcomeData, setOutcomeData] = useState<OutcomeData | null>(null);
  const [isLoadingMedia, setIsLoadingMedia] = useState(false);

  // Calculate DPD (Days Past Due)
  useEffect(() => {
    if (formData.emiDueDate) {
      const dueDate = new Date(formData.emiDueDate);
      const today = new Date();
      const diffTime = today.getTime() - dueDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDpd(Math.max(0, diffDays));
    }
  }, [formData.emiDueDate]);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const fillMockData = () => {
    const dpd = [15, 25, 45, 60, 75, 95, 105, 150, 180][Math.floor(Math.random() * 9)];
    const originalAmount = Math.floor(Math.random() * 400000) + 50000;
    const outstanding = Math.floor(originalAmount * (Math.random() * 0.4 + 0.5));
    
    setFormData((prev) => ({
      ...prev,
      originalAmount: originalAmount.toString(),
      outstandingAmount: outstanding.toString(),
      lastPaymentAmount: (Math.floor(Math.random() * 15000) + 2000).toString(),
      emiDueDate: getDateOffset(dpd),
      lastPaymentDate: getDateOffset(dpd + 30),
      loanType: LOAN_TYPES[Math.floor(Math.random() * LOAN_TYPES.length)],
    }));
  };

  const generateRoomName = () => {
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const phoneLastTen = formData.phone.slice(-10);
    return `Test_Campaign_${phoneLastTen}_${timestamp}`;
  };

  const fetchMediaFiles = async (room: string) => {
    setIsLoadingMedia(true);

    if (!BLOB_STORAGE_URL) {
      console.error("[v0] BLOB_STORAGE_URL is not configured");
      setIsLoadingMedia(false);
      setIsSystemReady(true);
      return;
    }

    try {
      // Set recording URL directly (for audio player - uses direct URL)
      const recordingUrl = `${BLOB_STORAGE_URL}/${room}.mp4`;
      setRecordingUrl(recordingUrl);

      // Fetch transcript via proxy API
      try {
        const transcriptResponse = await fetch(`/api/proxy-blob?path=transcripts/${room}.json`);
        if (transcriptResponse.ok) {
          const transcriptData: TranscriptData = await transcriptResponse.json();
          if (transcriptData?.items && Array.isArray(transcriptData.items)) {
            setTranscriptData(transcriptData);
          }
        } else {
          console.log(`[v0] Transcript not found (${transcriptResponse.status})`);
        }
      } catch (error) {
        console.error("[v0] Transcript error:", error);
      }

      // Fetch analysis/outcome with retry logic
      await fetchAnalysisWithRetry(room, 5); // Retry up to 5 times
    } catch (error) {
      console.error("[v0] Error fetching media files:", error);
    } finally {
      setIsLoadingMedia(false);
      // System is ready for new call after processing is complete
      setIsSystemReady(true);
    }
  };

  const fetchAnalysisWithRetry = async (room: string, maxRetries: number): Promise<OutcomeData | null> => {
    if (!BLOB_STORAGE_URL) {
      console.error("[v0] BLOB_STORAGE_URL is not configured");
      return null;
    }

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        // Use proxy API to avoid CORS issues
        const analysisResponse = await fetch(`/api/proxy-blob?path=analysis/${room}.json`);

        if (analysisResponse.ok) {
          let outcomeData = await analysisResponse.json();
          if (typeof outcomeData === "string") {
            try { outcomeData = JSON.parse(outcomeData); } 
            catch { continue; }
          }
          if (outcomeData && typeof outcomeData === "object" && Object.keys(outcomeData).length > 0) {
            setOutcomeData(outcomeData);
            return outcomeData;
          }
        } else if (attempt === 1) {
          console.log(`[v0] Analysis not found yet (${analysisResponse.status}), will retry...`);
        }
      } catch (error) {
        console.error(`[v0] Analysis attempt ${attempt}/${maxRetries}:`, error);
      }
      if (attempt < maxRetries) await new Promise(resolve => setTimeout(resolve, 10000));
    }
    console.log("[v0] Analysis not available after all retries");
    return null;
  };

  const makeCall = async () => {
    if (!formData.phone || !formData.name) {
      alert("Please fill in at least Name and Phone Number");
      return;
    }

    if (!API_BASE_URL) {
      alert("API configuration error: NEXT_PUBLIC_API_BASE_URL is not set");
      return;
    }

    const room = generateRoomName();
    setRoomName(room);

    // Set connecting state
    setIsConnecting(true);
    setIsSystemReady(false);

    const payload = {
      number: formData.phone.startsWith("+")
        ? formData.phone
        : `+91${formData.phone}`,
      roomname: room,
      info: {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        nbfcName: formData.nbfcName,
        originalAmount: formData.originalAmount,
        outstandingAmount: formData.outstandingAmount,
        emiDueDate: formData.emiDueDate,
        dpd: dpd.toString(),
        lastPaymentDate: formData.lastPaymentDate,
        lastPaymentAmount: formData.lastPaymentAmount,
        loanType: formData.loanType,
      },
    };

    try {
      const response = await fetch(`${API_BASE_URL}/makecall`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        mode: "cors",
      });

      if (response.status === 200) {
        setIsConnecting(false);
        setIsCallActive(true);
        setIsOngoingCall(true);
        setRecordingUrl("");
        setTranscriptData(null);
        setOutcomeData(null);
        startPolling(room);
      } else {
        setIsConnecting(false);
        setIsSystemReady(true);
        alert("Call could not be connected");
      }
    } catch (error) {
      console.error("[v0] Call error:", error);
      setIsConnecting(false);
      setIsSystemReady(true);
      alert("Error connecting call. Please check your network connection.");
    }
  };

  const startPolling = (room: string) => {
    let lastRoomPresent = false;
    const pollInterval = setInterval(async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/rooms`, { method: "GET", mode: "cors" });
        if (!response.ok) return;
        
        const data = await response.json();
        const roomPresent = data.rooms?.some((r: { name: string }) => r.name === room) || false;
        setIsOngoingCall(roomPresent);
        
        if (!roomPresent && lastRoomPresent) {
          setIsCallActive(false);
          setIsOngoingCall(false);
          clearInterval(pollInterval);
          fetchMediaFiles(room);
        }
        lastRoomPresent = roomPresent;
      } catch (error) {
        console.error("[v0] Polling error:", error);
      }
    }, 2000);
  };



  const formatQuestion = (code: string) => ({
    if_the_user_promised_to_pay_then_what_was_the_amount: "Promised Payment Amount",
    if_the_user_promised_to_pay_then_what_was_the_date_in_yyyymmdd_hhmm_format: "Promised Payment Date",
    does_the_user_promised_to_pay: "Did the user promise to pay?",
    what_was_the_summary_of_the_conversation: "Conversation Summary",
  }[code] || code.replace(/_/g, " "));

  const formatAnswer = (val: string) => {
    if (val === "True") return "Yes";
    if (val === "False") return "No";
    if (val === "[]") return "None specified";
    if (val === "0.0") return "Not provided";
    if (/^\d{8}_\d{4}$/.test(val)) 
      return `${val.slice(6,8)}/${val.slice(4,6)}/${val.slice(0,4)} ${val.slice(9,11)}:${val.slice(11,13)}`;
    return val;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col" id="demo">
      <div className="flex-1 pb-12">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:min-h-[calc(100vh-140px)]">
            {/* Left Panel - Form */}
            <div className="flex flex-col">
              <Card className="flex flex-col lg:flex-1 lg:overflow-hidden lg:h-full shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-4 flex-shrink-0 border-b border-gray-100">
                  <CardTitle className="flex items-center text-xl font-bold text-gray-900">
                    <Users className="w-5 h-5 mr-3 text-blue-600" />
                    Customer Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 text-sm lg:flex-1 lg:overflow-y-auto lg:min-h-0 p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField id="name" label="Name" value={formData.name} 
                      onChange={(v) => handleInputChange("name", v)} 
                      placeholder="Enter customer name" required />
                    <FormField id="phone" label="Phone Number" value={formData.phone}
                      onChange={(v) => handleInputChange("phone", v)}
                      placeholder="Enter phone number" required />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField id="email" label="Email" type="email" value={formData.email}
                      onChange={(v) => handleInputChange("email", v)}
                      placeholder="Enter email address" />
                    <FormField id="nbfcName" label="NBFC / Lender" value={formData.nbfcName}
                      onChange={(v) => handleInputChange("nbfcName", v)}
                      placeholder="Enter lender name" />
                  </div>

                  {/* Loan Details */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-gray-900 flex items-center">
                        <DollarSign className="w-5 h-5 mr-2 text-green-600" />
                        Loan Details
                      </h3>
                      <Button
                        onClick={fillMockData}
                        size="sm"
                        className="h-9 px-4 text-sm bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg rounded-lg font-medium"
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                        Generate
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField id="originalAmount" label="Original Amount" 
                        value={formData.originalAmount}
                        onChange={(v) => handleInputChange("originalAmount", v)}
                        placeholder="₹0" />
                      <FormField id="outstandingAmount" label="Outstanding Amount"
                        value={formData.outstandingAmount}
                        onChange={(v) => handleInputChange("outstandingAmount", v)}
                        placeholder="₹0" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField id="emiDueDate" label="EMI Due Date" type="date"
                        value={formData.emiDueDate}
                        onChange={(v) => handleInputChange("emiDueDate", v)} />

                      <div className="space-y-2">
                        <Label className="text-sm font-semibold text-gray-700">
                          Days Past Due
                        </Label>
                        <div className="mt-1 p-3 bg-gray-50 rounded-lg flex items-center justify-between border border-gray-200">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                            <span className="text-sm text-gray-600">DPD:</span>
                          </div>
                          <Badge
                            variant={
                              dpd > 30
                                ? "destructive"
                                : dpd > 0
                                ? "secondary"
                                : "default"
                            }
                            className="text-sm px-3 py-1 font-medium"
                          >
                            {dpd} days
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField id="lastPaymentDate" label="Last Payment Date" type="date"
                        value={formData.lastPaymentDate}
                        onChange={(v) => handleInputChange("lastPaymentDate", v)} />
                      <FormField id="lastPaymentAmount" label="Last Payment Amount"
                        value={formData.lastPaymentAmount}
                        onChange={(v) => handleInputChange("lastPaymentAmount", v)}
                        placeholder="₹0" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="loanType" className="text-sm font-semibold text-gray-700">
                        Loan Type
                      </Label>
                      <Select value={formData.loanType} onValueChange={(v) => handleInputChange("loanType", v)}>
                        <SelectTrigger className="h-12 border-gray-200 focus:ring-2 focus:ring-blue-500 rounded-lg">
                          <SelectValue placeholder="Select loan type" />
                        </SelectTrigger>
                        <SelectContent>
                          {["Personal Loan", "Smartphone EMI", "2-Wheeler Loan", "Business Loan", 
                            "Home Loan", "Car Loan", "Education Loan", "Gold Loan", "Credit Card"]
                            .map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
                <div className="p-6 pt-0 flex-shrink-0 border-t border-gray-100 bg-gray-50/50">
                  <Button
                    onClick={makeCall}
                    disabled={isOngoingCall || isConnecting || isCallActive || !isSystemReady || !formData.name || !formData.phone}
                    className={`w-full shadow-lg h-14 rounded-lg font-medium ${
                      isOngoingCall ? 'bg-green-600 animate-pulse' : 
                      'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800'
                    } text-white disabled:opacity-50`}
                    size="lg"
                  >
                    {(isConnecting || (!isSystemReady && !isOngoingCall)) ? (
                      <><Loader2 className="w-4 h-4 mr-2 animate-spin" />{isConnecting ? "Connecting..." : "Processing..."}</>
                    ) : (
                      <><Phone className="w-4 h-4 mr-2" />{isOngoingCall ? "Ongoing Call" : isCallActive ? "Call in Progress..." : "Start Call"}</>
                    )}
                  </Button>
                </div>
              </Card>
            </div>

            {/* Right Panel - Call Interface (View Only) */}
            <div className="flex flex-col">
              <Card className="flex flex-col lg:flex-1 lg:overflow-hidden lg:h-full shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                <CardHeader className="pb-4 flex-shrink-0 border-b border-gray-100">
                  <CardTitle className="flex items-center justify-between text-xl font-bold text-gray-900">
                    <span>Call Management</span>
                    <div className="flex items-center space-x-3">
                      {isCallActive && (
                        <Badge
                          variant="secondary"
                          className="bg-green-100 text-green-800 text-sm px-3 py-1 font-medium"
                        >
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                          Live
                        </Badge>
                      )}
                      {isLoadingMedia && (
                        <Badge
                          variant="secondary"
                          className="bg-blue-100 text-blue-800 text-sm px-3 py-1 font-medium"
                        >
                          Loading...
                        </Badge>
                      )}
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 text-sm lg:flex-1 lg:overflow-y-auto lg:min-h-0 p-6">
                  {/* Outcomes Section */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-bold text-gray-900 flex items-center">
                        <BarChart3 className="w-5 h-5 mr-2 text-purple-600" />
                        Call Outcomes
                      </h3>
                      <div className="flex gap-2">
                        {!outcomeData && roomName && (
                          <Button variant="outline" size="sm" onClick={() => fetchAnalysisWithRetry(roomName, 1)}
                            disabled={isLoadingMedia} className="h-9 px-3 text-sm border-gray-200 hover:bg-gray-50 rounded-lg">
                            {isLoadingMedia ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <BarChart3 className="w-4 h-4 mr-2" />}
                            Refresh
                          </Button>
                        )}
                        {outcomeData && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              window.open(
                                `/api/proxy-blob?path=analysis/${roomName}.json`,
                                "_blank"
                              )
                            }
                            className="h-9 px-3 text-sm border-gray-200 hover:bg-gray-50 rounded-lg"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                        )}
                      </div>
                    </div>

                    {outcomeData ? (
                      <div className="space-y-3 max-h-[300px] overflow-y-auto border rounded-xl p-4 bg-gray-50/50">
                        {Object.entries(outcomeData)
                          .filter(
                            ([, value]) =>
                              value !== null &&
                              value !== undefined &&
                              value !== ""
                          )
                          .sort(([a], [b]) => a.localeCompare(b))
                          .map(([questionCode, answer]) => (
                            <div
                              key={questionCode}
                              className="border-l-4 border-blue-400 pl-4 py-3 bg-white rounded-lg shadow-sm"
                            >
                              <div className="text-sm font-semibold text-gray-700 mb-2">
                                {formatQuestion(questionCode)}
                              </div>
                              <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg border">
                                {formatAnswer(String(answer))}
                              </div>
                            </div>
                          ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500 border rounded-xl bg-gray-50/50">
                        <BarChart3 className="w-8 h-8 mx-auto mb-3 opacity-50" />
                        <p className="text-sm font-medium">
                          {roomName
                            ? "Call analysis is being generated. This may take a few minutes after the call ends."
                            : "Call analysis will appear here after the call"}
                        </p>
                        {roomName && (
                          <p className="text-sm mt-2 text-gray-400">
                            You can also use the Refresh button above to check
                            manually.
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <Separator className="my-6" />

                  {/* Recording Controls Section */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-bold text-gray-900 flex items-center">
                        <Phone className="w-5 h-5 mr-2 text-green-600" />
                        Call Recording
                      </h3>
                      {recordingUrl && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(recordingUrl, "_blank")}
                          className="h-9 px-3 text-sm border-gray-200 hover:bg-gray-50 rounded-lg"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      )}
                    </div>

                    {recordingUrl ? (
                      <audio controls className="w-full h-12 rounded-lg border border-gray-200">
                        <source src={recordingUrl} type="video/mp4" />
                      </audio>
                    ) : (
                      <div className="text-center py-6 text-gray-500 border rounded-xl bg-gray-50/50">
                        {isCallActive ? (
                          <><div className="w-6 h-6 mx-auto mb-3 opacity-50 bg-red-500 rounded-full animate-pulse" /><p className="text-sm font-medium">Recording in progress...</p></>
                        ) : (
                          <><Download className="w-6 h-6 mx-auto mb-3 opacity-50" /><p className="text-sm font-medium">Recording will appear here after the call</p></>
                        )}
                      </div>
                    )}
                  </div>

                  <Separator className="my-6" />

                  {/* Transcript Section */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-bold text-gray-900 flex items-center">
                        <FileText className="w-5 h-5 mr-2 text-indigo-600" />
                        Call Transcript
                      </h3>
                      {transcriptData && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            window.open(
                              `/api/proxy-blob?path=transcripts/${roomName}.json`,
                              "_blank"
                            )
                          }
                          className="h-9 px-3 text-sm border-gray-200 hover:bg-gray-50 rounded-lg"
                        >
                          <FileText className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      )}
                    </div>

                    {transcriptData &&
                    transcriptData.items &&
                    transcriptData.items.length > 0 ? (
                      <div className="space-y-4 max-h-[400px] overflow-y-auto border rounded-xl p-4 bg-gray-50/50">
                        {transcriptData.items.map((item, index) => (
                          <div
                            key={item.id || index}
                            className={`p-4 rounded-lg border-l-4 shadow-sm ${
                              item.role === "assistant"
                                ? "bg-blue-50 border-blue-400"
                                : "bg-green-50 border-green-400"
                            }`}
                          >
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-sm font-semibold">
                                {item.role === "assistant"
                                  ? "Agent"
                                  : "Customer"}
                              </span>
                              {item.interrupted && (
                                <Badge
                                  variant="destructive"
                                  className="text-sm px-2 py-1 font-medium"
                                >
                                  Interrupted
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-700 leading-relaxed">
                              {item.content.join(" ")}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-3 text-slate-500 border rounded-lg bg-slate-50">
                        <FileText className="w-4 h-4 mx-auto mb-1 opacity-50" />
                        <p className="text-xs">Transcript will appear here after the call</p>
                      </div>
                    )}
                  </div>

                  <Separator className="my-2" />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
