import { useState } from "react";
import { Search, Bot, Sparkles, TrendingUp, Shield, Heart, Zap, Building2, Leaf, Briefcase, Filter, Users, GraduationCap, Baby, ExternalLink, FileText, CheckCircle, Clock, AlertCircle, ArrowRight, Download, Upload, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface Scheme {
  id: string;
  name: string;
  description: string;
  department: string;
  eligibility: string;
  benefits: string;
  category: string;
  demographicCategory: string[];
  genderEligibility: string[];
  ageGroup?: string;
  incomeLimit?: string;
  applicationProcess?: string;
  requiredDocuments?: string[];
  officialWebsite?: string;
  applicationDeadline?: string;
  processingTime?: string;
}

interface ApplicationFormData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  category: string;
  gender: string;
  annualIncome: string;
  additionalInfo: string;
}

const demographicCategories = [
  { value: "all", label: "All Categories" },
  { value: "general", label: "General" },
  { value: "obc", label: "OBC (Other Backward Classes)" },
  { value: "sc", label: "SC (Scheduled Castes)" },
  { value: "st", label: "ST (Scheduled Tribes)" },
  { value: "ews", label: "EWS (Economically Weaker Section)" },
  { value: "minority", label: "Minority Communities" }
];

const genderCategories = [
  { value: "all", label: "All Genders" },
  { value: "women", label: "Women" },
  { value: "men", label: "Men" },
  { value: "transgender", label: "Transgender" }
];

const specialCategories = [
  { value: "all", label: "All Groups" },
  { value: "students", label: "Students" },
  { value: "farmers", label: "Farmers" },
  { value: "elderly", label: "Senior Citizens" },
  { value: "disabled", label: "Persons with Disabilities" },
  { value: "entrepreneurs", label: "Entrepreneurs" },
  { value: "youth", label: "Youth (18-35)" }
];

const popularSectors = [
  { name: "Agriculture", icon: Leaf, color: "bg-green-500" },
  { name: "Healthcare", icon: Heart, color: "bg-red-500" },
  { name: "Education", icon: TrendingUp, color: "bg-blue-500" },
  { name: "Technology", icon: Zap, color: "bg-purple-500" },
  { name: "Infrastructure", icon: Building2, color: "bg-gray-500" },
  { name: "Employment", icon: Briefcase, color: "bg-orange-500" },
];

const allSchemes: Scheme[] = [
  // Agriculture Schemes
  {
    id: "1",
    name: "PM-KISAN Samman Nidhi",
    description: "Direct income support to farmers providing ₹6,000 per year",
    department: "Ministry of Agriculture & Farmers Welfare",
    eligibility: "Small and marginal farmers with landholding up to 2 hectares",
    benefits: "₹2,000 in three equal installments per year",
    category: "Agriculture",
    demographicCategory: ["all"],
    genderEligibility: ["all"],
    incomeLimit: "No income limit",
    applicationProcess: "Online application through PM-KISAN portal or Common Service Centers",
    requiredDocuments: ["Aadhaar Card", "Bank Account Details", "Land Records (Khatauni/Khesra)", "Self-declaration certificate"],
    officialWebsite: "https://pmkisan.gov.in",
    applicationDeadline: "Open throughout the year",
    processingTime: "30-45 days"
  },
  {
    id: "2",
    name: "Pradhan Mantri Fasal Bima Yojana",
    description: "Crop insurance scheme providing financial support to farmers",
    department: "Ministry of Agriculture & Farmers Welfare",
    eligibility: "All farmers growing notified crops in notified areas",
    benefits: "Comprehensive risk cover against crop loss",
    category: "Agriculture",
    demographicCategory: ["all"],
    genderEligibility: ["all"],
    applicationProcess: "Apply through banks, insurance companies, or online portal",
    requiredDocuments: ["Aadhaar Card", "Bank Account Details", "Land Records", "Sowing Certificate", "Previous year's insurance documents (if any)"],
    officialWebsite: "https://pmfby.gov.in",
    applicationDeadline: "Before sowing season cutoff dates",
    processingTime: "15-30 days"
  },
  // Healthcare Schemes
  {
    id: "3",
    name: "Ayushman Bharat - PM-JAY",
    description: "World's largest health insurance scheme providing coverage up to ₹5 lakh",
    department: "Ministry of Health and Family Welfare",
    eligibility: "Families identified through SECC database",
    benefits: "Free treatment up to ₹5 lakh per family per year",
    category: "Healthcare",
    demographicCategory: ["all"],
    genderEligibility: ["all"],
    applicationProcess: "Check eligibility and get Golden Card from nearest Ayushman Mitra",
    requiredDocuments: ["Aadhaar Card", "Ration Card", "Mobile Number for OTP", "Family details"],
    officialWebsite: "https://pmjay.gov.in",
    applicationDeadline: "No deadline - ongoing scheme",
    processingTime: "Instant card generation if eligible"
  },
  {
    id: "4",
    name: "Janani Suraksha Yojana",
    description: "Cash assistance for pregnant women to promote institutional delivery",
    department: "Ministry of Health and Family Welfare",
    eligibility: "Pregnant women, especially from BPL families",
    benefits: "₹1,400 in rural areas, ₹1,000 in urban areas",
    category: "Healthcare",
    demographicCategory: ["sc", "st", "general"],
    genderEligibility: ["women"],
    applicationProcess: "Register at nearest Anganwadi or health center during pregnancy",
    requiredDocuments: ["Aadhaar Card", "Pregnancy Registration Card", "Bank Account Details", "BPL Card (if applicable)"],
    officialWebsite: "https://nhm.gov.in",
    applicationDeadline: "Register before delivery",
    processingTime: "Immediate after institutional delivery"
  },
  // Education Schemes
  {
    id: "5",
    name: "PM Scholarship Scheme",
    description: "Financial assistance for higher education to meritorious students",
    department: "Ministry of Education",
    eligibility: "Students with family income less than ₹6 lakh per annum",
    benefits: "Scholarship amount varies from ₹10,000 to ₹25,000 per year",
    category: "Education",
    demographicCategory: ["all"],
    genderEligibility: ["all"],
    ageGroup: "18-25 years",
    applicationProcess: "Apply online through National Scholarship Portal",
    requiredDocuments: ["Aadhaar Card", "Income Certificate", "Academic Certificates", "Bank Account Details", "Caste Certificate (if applicable)"],
    officialWebsite: "https://scholarships.gov.in",
    applicationDeadline: "Usually October-November each year",
    processingTime: "3-6 months"
  },
  {
    id: "6",
    name: "Post Matric Scholarship for SC Students",
    description: "Financial assistance for SC students pursuing higher education",
    department: "Ministry of Social Justice and Empowerment",
    eligibility: "SC students with family income up to ₹2.5 lakh per annum",
    benefits: "Full tuition fee + maintenance allowance",
    category: "Education",
    demographicCategory: ["sc"],
    genderEligibility: ["all"],
    incomeLimit: "₹2.5 lakh per annum",
    applicationProcess: "Apply through state government portals or National Scholarship Portal",
    requiredDocuments: ["SC Caste Certificate", "Income Certificate", "Academic Certificates", "Aadhaar Card", "Bank Account Details"],
    officialWebsite: "https://scholarships.gov.in",
    applicationDeadline: "State-specific deadlines",
    processingTime: "4-8 months"
  },
  {
    id: "7",
    name: "Pre Matric Scholarship for ST Students",
    description: "Educational support for ST students in classes IX and X",
    department: "Ministry of Tribal Affairs",
    eligibility: "ST students studying in classes IX and X",
    benefits: "₹150 per month for day scholars, ₹350 for hostellers",
    category: "Education",
    demographicCategory: ["st"],
    genderEligibility: ["all"],
    ageGroup: "14-18 years",
    applicationProcess: "Apply through school or online portal",
    requiredDocuments: ["ST Caste Certificate", "School Enrollment Certificate", "Income Certificate", "Aadhaar Card", "Bank Account Details"],
    officialWebsite: "https://scholarships.gov.in",
    applicationDeadline: "September-October each year",
    processingTime: "2-4 months"
  },
  {
    id: "8",
    name: "Begum Hazrat Mahal National Scholarship",
    description: "Merit-cum-means scholarship for girl students from minority communities",
    department: "Ministry of Minority Affairs",
    eligibility: "Girl students from minority communities studying in classes IX-XII",
    benefits: "₹5,000 to ₹12,000 per year",
    category: "Education",
    demographicCategory: ["minority"],
    genderEligibility: ["women"],
    ageGroup: "14-18 years",
    applicationProcess: "Apply online through Minority Affairs Ministry portal",
    requiredDocuments: ["Minority Community Certificate", "Income Certificate", "Academic Certificates", "Aadhaar Card", "Bank Account Details"],
    officialWebsite: "https://scholarships.gov.in",
    applicationDeadline: "October-November each year",
    processingTime: "3-5 months"
  },
  // Women-specific schemes
  {
    id: "9",
    name: "Pradhan Mantri Matru Vandana Yojana",
    description: "Maternity benefit for pregnant and lactating women",
    department: "Ministry of Women and Child Development",
    eligibility: "Pregnant and lactating mothers (excluding government employees)",
    benefits: "₹5,000 in three installments",
    category: "Healthcare",
    demographicCategory: ["all"],
    genderEligibility: ["women"],
    applicationProcess: "Register at Anganwadi center during pregnancy",
    requiredDocuments: ["Aadhaar Card", "Bank Account Details", "MCP Card", "Delivery Certificate"],
    officialWebsite: "https://wcd.nic.in",
    applicationDeadline: "Register within 150 days of pregnancy",
    processingTime: "Installments paid as per schedule"
  },
  {
    id: "10",
    name: "Stand Up India Scheme",
    description: "Bank loans for women and SC/ST entrepreneurs",
    department: "Ministry of Finance",
    eligibility: "Women, SC/ST entrepreneurs for setting up greenfield enterprises",
    benefits: "Bank loans between ₹10 lakh to ₹1 crore",
    category: "Employment",
    demographicCategory: ["sc", "st", "women"],
    genderEligibility: ["women", "men"],
    applicationProcess: "Apply through participating banks with business plan",
    requiredDocuments: ["Business Plan", "Project Report", "Aadhaar Card", "Educational Certificates", "Caste Certificate (if applicable)"],
    officialWebsite: "https://standupmitra.in",
    applicationDeadline: "Open throughout the year",
    processingTime: "45-90 days"
  }
];

// Application Assistance Modal Component
function ApplicationAssistanceModal({ scheme }: { scheme: Scheme }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<ApplicationFormData>({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    category: "",
    gender: "",
    annualIncome: "",
    additionalInfo: ""
  });
  const [checkedDocs, setCheckedDocs] = useState<string[]>([]);
  
  const handleDocumentCheck = (doc: string, checked: boolean) => {
    if (checked) {
      setCheckedDocs([...checkedDocs, doc]);
    } else {
      setCheckedDocs(checkedDocs.filter(d => d !== doc));
    }
  };
  
  const handleInputChange = (field: keyof ApplicationFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };
  
  const isStepComplete = (step: number) => {
    switch (step) {
      case 1: return true; // Overview step
      case 2: return scheme.requiredDocuments ? checkedDocs.length === scheme.requiredDocuments.length : true;
      case 3: return formData.fullName && formData.email && formData.phone && formData.address;
      case 4: return true; // Final step
      default: return false;
    }
  };
  
  return (
    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-primary" />
          Apply for {scheme.name}
        </DialogTitle>
        <DialogDescription>
          Let our AI guide you through the application process step by step
        </DialogDescription>
      </DialogHeader>
      
      {/* Progress Steps */}
      <div className="flex items-center space-x-4 py-4">
        {[1, 2, 3, 4].map((step) => (
          <div key={step} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              currentStep === step 
                ? 'bg-primary text-primary-foreground'
                : currentStep > step
                ? 'bg-green-500 text-white'
                : 'bg-muted text-muted-foreground'
            }`}>
              {currentStep > step ? <CheckCircle className="h-4 w-4" /> : step}
            </div>
            {step < 4 && (
              <div className={`w-16 h-1 mx-2 ${
                currentStep > step ? 'bg-green-500' : 'bg-muted'
              }`} />
            )}
          </div>
        ))}
      </div>
      
      {/* Step Content */}
      <div className="space-y-6">
        {currentStep === 1 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Scheme Overview
            </h3>
            
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Application Process</AlertTitle>
              <AlertDescription>
                {scheme.applicationProcess || "Follow the standard government application process through official channels."}
              </AlertDescription>
            </Alert>
            
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Processing Time
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{scheme.processingTime || "Contact department for details"}</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Application Deadline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{scheme.applicationDeadline || "Check official website"}</p>
                </CardContent>
              </Card>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-green-600 font-medium">{scheme.benefits}</p>
              </CardContent>
            </Card>
          </div>
        )}
        
        {currentStep === 2 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Required Documents
            </h3>
            
            <Alert>
              <Download className="h-4 w-4" />
              <AlertTitle>Document Checklist</AlertTitle>
              <AlertDescription>
                Please ensure you have all the required documents before proceeding with the application.
              </AlertDescription>
            </Alert>
            
            <div className="space-y-3">
              {scheme.requiredDocuments?.map((doc, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 border rounded-lg">
                  <Checkbox 
                    id={`doc-${index}`}
                    checked={checkedDocs.includes(doc)}
                    onCheckedChange={(checked) => handleDocumentCheck(doc, checked as boolean)}
                  />
                  <label htmlFor={`doc-${index}`} className="text-sm font-medium flex-1">
                    {doc}
                  </label>
                  <Badge variant={checkedDocs.includes(doc) ? "default" : "secondary"}>
                    {checkedDocs.includes(doc) ? "Ready" : "Required"}
                  </Badge>
                </div>
              )) || (
                <p className="text-sm text-muted-foreground">Document requirements will be specified during the application process.</p>
              )}
            </div>
          </div>
        )}
        
        {currentStep === 3 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Users className="h-5 w-5" />
              Personal Information
            </h3>
            
            <Alert>
              <Shield className="h-4 w-4" />
              <AlertTitle>Data Privacy</AlertTitle>
              <AlertDescription>
                Your information is secure and will only be used for application assistance. Final submission happens on official government portals.
              </AlertDescription>
            </Alert>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name *</Label>
                <Input 
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  placeholder="Enter your full name"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input 
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input 
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="+91 98765 43210"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General</SelectItem>
                    <SelectItem value="obc">OBC</SelectItem>
                    <SelectItem value="sc">SC</SelectItem>
                    <SelectItem value="st">ST</SelectItem>
                    <SelectItem value="ews">EWS</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <Select value={formData.gender} onValueChange={(value) => handleInputChange('gender', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="transgender">Transgender</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="income">Annual Income</Label>
                <Input 
                  id="income"
                  value={formData.annualIncome}
                  onChange={(e) => handleInputChange('annualIncome', e.target.value)}
                  placeholder="₹ 2,50,000"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="address">Address *</Label>
              <Textarea 
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="Enter your complete address"
                rows={3}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="additional">Additional Information</Label>
              <Textarea 
                id="additional"
                value={formData.additionalInfo}
                onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                placeholder="Any additional information relevant to your application"
                rows={2}
              />
            </div>
          </div>
        )}
        
        {currentStep === 4 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              Ready to Apply
            </h3>
            
            <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertTitle>Application Ready</AlertTitle>
              <AlertDescription>
                Your application information has been prepared. Click below to proceed to the official government portal.
              </AlertDescription>
            </Alert>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Application Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Applicant:</span> {formData.fullName || "Not provided"}
                  </div>
                  <div>
                    <span className="font-medium">Email:</span> {formData.email || "Not provided"}
                  </div>
                  <div>
                    <span className="font-medium">Phone:</span> {formData.phone || "Not provided"}
                  </div>
                  <div>
                    <span className="font-medium">Category:</span> {formData.category || "Not specified"}
                  </div>
                </div>
                <Separator />
                <div>
                  <span className="font-medium text-sm">Documents Ready:</span>
                  <div className="text-sm text-muted-foreground mt-1">
                    {checkedDocs.length > 0 ? checkedDocs.join(", ") : "Please complete document checklist"}
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="space-y-3">
              <Button 
                className="w-full" 
                size="lg"
                onClick={() => window.open(scheme.officialWebsite || '#', '_blank')}
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Proceed to Official Application Portal
              </Button>
              
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" size="sm">
                  <Phone className="h-4 w-4 mr-2" />
                  Contact Support
                </Button>
                <Button variant="outline" className="flex-1" size="sm">
                  <MapPin className="h-4 w-4 mr-2" />
                  Find Nearest Center
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Navigation Buttons */}
      <div className="flex justify-between pt-6 border-t">
        <Button 
          variant="outline" 
          onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
          disabled={currentStep === 1}
        >
          Previous
        </Button>
        
        <div className="text-sm text-muted-foreground flex items-center">
          Step {currentStep} of 4
        </div>
        
        <Button 
          onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}
          disabled={currentStep === 4 || !isStepComplete(currentStep)}
        >
          {currentStep === 4 ? 'Complete' : 'Next'}
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </DialogContent>
  );
}

export default function Index() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Scheme[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedDemographicCategory, setSelectedDemographicCategory] = useState("all");
  const [selectedGenderCategory, setSelectedGenderCategory] = useState("all");
  const [selectedSpecialCategory, setSelectedSpecialCategory] = useState("all");
  const [activeTab, setActiveTab] = useState("search");

  const filterSchemes = (schemes: Scheme[]) => {
    return schemes.filter(scheme => {
      const matchesDemographic = selectedDemographicCategory === "all" ||
        scheme.demographicCategory.includes(selectedDemographicCategory) ||
        scheme.demographicCategory.includes("all");

      const matchesGender = selectedGenderCategory === "all" ||
        scheme.genderEligibility.includes(selectedGenderCategory) ||
        scheme.genderEligibility.includes("all");

      const matchesSpecial = selectedSpecialCategory === "all" ||
        (selectedSpecialCategory === "students" && scheme.category === "Education") ||
        (selectedSpecialCategory === "farmers" && scheme.category === "Agriculture") ||
        (selectedSpecialCategory === "women" && scheme.genderEligibility.includes("women"));

      return matchesDemographic && matchesGender && matchesSpecial;
    });
  };

  const handleSearch = async () => {
    setIsSearching(true);
    setHasSearched(true);

    // Simulate AI search delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    let results: Scheme[] = allSchemes;

    // Filter by search query if provided
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      results = allSchemes.filter(scheme =>
        scheme.name.toLowerCase().includes(query) ||
        scheme.description.toLowerCase().includes(query) ||
        scheme.category.toLowerCase().includes(query) ||
        scheme.department.toLowerCase().includes(query)
      );
    }

    // Apply category filters
    results = filterSchemes(results);

    setSearchResults(results);
    setIsSearching(false);
  };

  const handleCategorySearch = () => {
    setHasSearched(true);
    const results = filterSchemes(allSchemes);
    setSearchResults(results);
  };

  const handleSectorClick = (sectorName: string) => {
    setSearchQuery(sectorName);
    const results = filterSchemes(allSchemes.filter(scheme =>
      scheme.category.toLowerCase() === sectorName.toLowerCase()
    ));
    setSearchResults(results);
    setHasSearched(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-br from-primary to-secondary p-2 rounded-lg">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">YojanaAI</h1>
            </div>
            <Badge variant="secondary" className="flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              AI Powered
            </Badge>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-foreground mb-4">
            Discover Government Schemes
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> with YojanaAI</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Find relevant government schemes for any sector instantly. Our AI-powered search helps you discover benefits, eligibility criteria, and guided application assistance.
          </p>

          {/* Search and Filter Interface */}
          <div className="max-w-4xl mx-auto mb-8">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="search" className="flex items-center gap-2">
                  <Search className="h-4 w-4" />
                  Search Schemes
                </TabsTrigger>
                <TabsTrigger value="filter" className="flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Filter by Category
                </TabsTrigger>
              </TabsList>

              <TabsContent value="search" className="space-y-4">
                <div className="relative">
                  <Input
                    placeholder="Search for schemes by sector, name, or keywords..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    className="text-lg py-6 pl-12 pr-24 rounded-xl border-2 focus:border-primary"
                  />
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Button
                    onClick={handleSearch}
                    disabled={isSearching}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 rounded-lg"
                  >
                    {isSearching ? (
                      <div className="flex items-center gap-2">
                        <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                        Searching...
                      </div>
                    ) : (
                      <>
                        <Bot className="h-4 w-4 mr-2" />
                        Search
                      </>
                    )}
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="filter" className="space-y-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Demographic Category
                    </label>
                    <Select value={selectedDemographicCategory} onValueChange={setSelectedDemographicCategory}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {demographicCategories.map(cat => (
                          <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Heart className="h-4 w-4" />
                      Gender Eligibility
                    </label>
                    <Select value={selectedGenderCategory} onValueChange={setSelectedGenderCategory}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {genderCategories.map(cat => (
                          <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <GraduationCap className="h-4 w-4" />
                      Special Groups
                    </label>
                    <Select value={selectedSpecialCategory} onValueChange={setSelectedSpecialCategory}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {specialCategories.map(cat => (
                          <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button onClick={handleCategorySearch} className="w-full">
                  <Filter className="h-4 w-4 mr-2" />
                  Apply Filters
                </Button>
              </TabsContent>
            </Tabs>
          </div>

          {/* Popular Sectors */}
          {!hasSearched && (
            <div className="mb-12">
              <h3 className="text-lg font-semibold text-foreground mb-4">Popular Sectors</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {popularSectors.map((sector) => (
                  <Button
                    key={sector.name}
                    variant="outline"
                    onClick={() => handleSectorClick(sector.name)}
                    className="flex items-center gap-2 hover:scale-105 transition-transform"
                  >
                    <div className={`p-1 rounded ${sector.color}`}>
                      <sector.icon className="h-4 w-4 text-white" />
                    </div>
                    {sector.name}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Search Results */}
        {hasSearched && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-foreground">
                {isSearching ? "Searching..." : `Found ${searchResults.length} schemes`}
                {searchQuery && ` for "${searchQuery}"`}
              </h3>
              {searchResults.length > 0 && (
                <Badge variant="outline" className="flex items-center gap-1">
                  <Shield className="h-3 w-3" />
                  Government Verified
                </Badge>
              )}
            </div>

            {isSearching ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardHeader>
                      <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                      <div className="h-3 bg-muted rounded w-1/2" />
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="h-3 bg-muted rounded" />
                        <div className="h-3 bg-muted rounded w-5/6" />
                        <div className="h-3 bg-muted rounded w-4/6" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : searchResults.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {searchResults.map((scheme) => (
                  <Card key={scheme.id} className="hover:shadow-lg transition-all duration-300 hover:scale-105">
                    <CardHeader>
                      <CardTitle className="text-lg">{scheme.name}</CardTitle>
                      <CardDescription>{scheme.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div>
                        <p className="text-sm font-semibold text-muted-foreground">Department:</p>
                        <p className="text-sm">{scheme.department}</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-muted-foreground">Eligibility:</p>
                        <p className="text-sm">{scheme.eligibility}</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-muted-foreground">Benefits:</p>
                        <p className="text-sm text-green-600 font-medium">{scheme.benefits}</p>
                      </div>
                      {scheme.incomeLimit && (
                        <div>
                          <p className="text-sm font-semibold text-muted-foreground">Income Limit:</p>
                          <p className="text-sm">{scheme.incomeLimit}</p>
                        </div>
                      )}
                      {scheme.ageGroup && (
                        <div>
                          <p className="text-sm font-semibold text-muted-foreground">Age Group:</p>
                          <p className="text-sm">{scheme.ageGroup}</p>
                        </div>
                      )}
                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="secondary">{scheme.category}</Badge>
                        {scheme.demographicCategory.filter(cat => cat !== "all").map(cat => (
                          <Badge key={cat} variant="outline">
                            {demographicCategories.find(dc => dc.value === cat)?.label || cat.toUpperCase()}
                          </Badge>
                        ))}
                        {scheme.genderEligibility.filter(gender => gender !== "all").map(gender => (
                          <Badge key={gender} variant="outline" className="bg-pink-50 text-pink-700">
                            {genderCategories.find(gc => gc.value === gender)?.label || gender}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button className="flex-1">
                              <FileText className="h-4 w-4 mr-2" />
                              Apply Now
                            </Button>
                          </DialogTrigger>
                          <ApplicationAssistanceModal scheme={scheme} />
                        </Dialog>
                        
                        {scheme.officialWebsite && (
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => window.open(scheme.officialWebsite, '_blank')}
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="text-center py-12">
                <CardContent>
                  <Bot className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">No schemes found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search criteria or category filters. You can search for keywords like "agriculture", "healthcare", or "education", or use different demographic categories.
                  </p>
                  <div className="flex gap-2 justify-center">
                    <Button onClick={() => {setSearchQuery(""); setHasSearched(false); setSearchResults([]);}}>
                      Start New Search
                    </Button>
                    <Button variant="outline" onClick={() => {
                      setSelectedDemographicCategory("all");
                      setSelectedGenderCategory("all");
                      setSelectedSpecialCategory("all");
                    }}>
                      Reset Filters
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}

        {/* Features Section */}
        {!hasSearched && (
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Bot className="h-12 w-12 text-primary mx-auto mb-2" />
                <CardTitle>AI-Powered Search</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Advanced AI understands your queries and finds the most relevant government schemes for your needs.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Shield className="h-12 w-12 text-secondary mx-auto mb-2" />
                <CardTitle>Application Assistance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Step-by-step guidance through the application process with document checklists and form assistance.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Zap className="h-12 w-12 text-orange-500 mx-auto mb-2" />
                <CardTitle>Instant Results</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Get comprehensive scheme details including eligibility, benefits, and direct links to application portals.
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="bg-gradient-to-br from-primary to-secondary p-2 rounded-lg">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-foreground">YojanaAI</h1>
            </div>
            <p className="text-muted-foreground">
              Empowering citizens with AI-driven access to government schemes and guided application assistance
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
