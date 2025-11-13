import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '../components/ui/Card';
import Button from '../components/ui/Button';
import Label from '../components/ui/Label';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../components/ui/Dialog';
import {
  CheckCircleIcon,
  SpinnerIcon,
  UploadCloudIcon,
  FileIcon,
} from '../components/icons';
import { useAuth } from '../hooks/useAuth';
import { Form1Data } from '../types';

/* ---------- CONFIG DATA ---------- */

const REGIONS = {
  '': { divisions: [], jurisdiction: '' },
  Bellary: {
    divisions: ['Senior Assistant Director of Factories and Boilers'],
    jurisdiction:
      'Areas comprising within the District limits of Ballari and Vijayanagara.',
  },
  Bengaluru: {
    divisions: ['Regional Office Bengaluru'],
    jurisdiction:
      'Areas comprising within the District limits of Bengaluru Urban and Rural.',
  },
};

const REQUIRED_DOCS = [
  { id: 'doc1', name: 'Site Plan', required: true },
  { id: 'doc2', name: 'Building Plan', required: true },
  { id: 'doc3', name: 'Ownership Document', required: true },
  { id: 'doc4', name: 'Applicant ID Proof', required: false },
];

const STEPS = [
  { id: 1, title: 'Region & Jurisdiction' },
  { id: 2, title: 'Application Details' },
  { id: 3, title: 'Documents & Payment' },
  { id: 4, title: 'Confirmation' },
] as const;

/* ---------- SHARED LAYOUT COMPONENTS ---------- */

const StepProgress: React.FC<{ currentStep: number }> = ({ currentStep }) => (
  <ol className="flex items-center gap-3 text-xs md:text-sm">
    {STEPS.map((step, index) => {
      const isActive = currentStep === step.id;
      const isCompleted = currentStep > step.id;

      return (
        <li
          key={step.id}
          className="flex items-center gap-2 flex-1 min-w-0"
        >
          <div
            className={`flex items-center justify-center rounded-full h-8 w-8 text-xs font-semibold ${
              isCompleted
                ? 'bg-green-500 text-white'
                : isActive
                ? 'bg-primary text-primary-foreground'
                : 'bg-slate-200 text-slate-600'
            }`}
          >
            {isCompleted ? (
              <CheckCircleIcon className="w-4 h-4" />
            ) : (
              step.id
            )}
          </div>
          <div className="flex flex-col min-w-0">
            <span
              className={`truncate font-medium ${
                isActive || isCompleted
                  ? 'text-slate-900'
                  : 'text-slate-500'
              }`}
            >
              {step.title}
            </span>
          </div>
          {index < STEPS.length - 1 && (
            <div
              className={`hidden md:block flex-1 h-px mx-2 ${
                currentStep > step.id ? 'bg-primary' : 'bg-slate-200'
              }`}
            />
          )}
        </li>
      );
    })}
  </ol>
);

const StepLayout: React.FC<{
  currentStep: number;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}> = ({ currentStep, title, subtitle, children }) => (
  <div className="py-8 bg-gradient-to-b from-slate-50 to-white min-h-[calc(100vh-140px)]">
    <div className="max-w-6xl mx-auto px-4 space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
          )}
        </div>
        <div className="text-xs font-medium text-slate-500">
          Step {currentStep} of {STEPS.length}
        </div>
      </div>

      <StepProgress currentStep={currentStep} />

      {children}
    </div>
  </div>
);

/* ---------- STEP 1: REGION & DIVISION ---------- */

const Step1_RegionSelection: React.FC<{
  onNext: (data: any) => void;
  currentStep: number;
}> = ({ onNext, currentStep }) => {
  const navigate = useNavigate();
  const [region, setRegion] = useState('');
  const [division, setDivision] = useState('');

  const selectedRegion = REGIONS[region as keyof typeof REGIONS];

  const handleNext = () => {
    if (region && division) {
      onNext({
        region,
        division,
        jurisdiction: selectedRegion.jurisdiction,
      });
    }
  };

  return (
    <StepLayout
      currentStep={currentStep}
      title="Approval of Plans (FORM No.1)"
      subtitle="We’ll automatically route your application to the right regional office."
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Main selection card */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Choose Region & Division</CardTitle>
            <CardDescription>
              Start by selecting the region where your factory is
              located. The system will suggest the appropriate division
              and jurisdiction automatically.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Select Form</Label>
              <Input
                value="FORM No.1 - Approval of Plans"
                disabled
                className="bg-slate-50"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="region">Select Region</Label>
                <Select
                  id="region"
                  value={region}
                  onChange={e => {
                    setRegion(e.target.value);
                    setDivision('');
                  }}
                >
                  <option value="">-- Select Region --</option>
                  {Object.keys(REGIONS)
                    .filter(Boolean)
                    .map(r => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                </Select>
              </div>

              <div>
                <Label htmlFor="division">Select Division</Label>
                <Select
                  id="division"
                  value={division}
                  onChange={e => setDivision(e.target.value)}
                  disabled={!region}
                >
                  <option value="">-- Select Division --</option>
                  {selectedRegion?.divisions.map(d => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Jurisdiction Preview</Label>
              <textarea
                className="w-full h-24 p-2 border rounded-md bg-slate-50 text-sm text-slate-700"
                readOnly
                value={region ? selectedRegion.jurisdiction : ''}
              />
              {!region && (
                <p className="text-xs text-slate-500">
                  Select a region to see the jurisdiction coverage.
                </p>
              )}
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button
              variant="secondary"
              onClick={() => navigate('/home')}
            >
              ← Back to Home
            </Button>
            <Button
              onClick={handleNext}
              disabled={!region || !division}
            >
              Continue to Application
            </Button>
          </CardFooter>
        </Card>

        {/* Side info card */}
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-base">
              Smart Routing Assistant
            </CardTitle>
            <CardDescription>
              Based on your region, FBIS routes applications to the
              correct office.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-700">
            <p>
              <strong>Why we ask this?</strong> To ensure faster
              processing and correct jurisdiction mapping.
            </p>
            <ul className="list-disc list-inside space-y-1">
              <li>Automatic jurisdiction validation</li>
              <li>Office contact details in your acknowledgement</li>
              <li>Helps avoid resubmission due to wrong routing</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </StepLayout>
  );
};

/* ---------- STEP 2: MAIN FORM ---------- */

const Step2_MainForm: React.FC<{
  onNext: (data: Form1Data) => void;
  onBack: () => void;
  initialData: Form1Data;
  currentStep: number;
}> = ({ onNext, onBack, initialData, currentStep }) => {
  const [formData, setFormData] = useState<Form1Data>(initialData);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file && file.name === 'sample-factory-doc.pdf') {
      alert(
        'Document parsed successfully. Fields have been pre-filled.'
      );
      setFormData(prev => ({
        ...prev,
        factoryName: 'ABC Manufacturing Pvt. Ltd.',
        factoryAddress: '123 Industrial Area, Peenya',
        ownerName: 'Mr. Kumar',
      }));
    }
  };

  return (
    <StepLayout
      currentStep={currentStep}
      title="Application Details"
      subtitle="Tell us about the applicant and the factory. You can always revisit this before final submission."
    >
      <div className="grid grid-cols-1 lg:grid-cols-[2fr,1fr] gap-6">
        <div className="space-y-6">
          {/* Upload Section at the Top */}
          <Card>
            <CardHeader>
              <CardTitle>Upload Supporting Document</CardTitle>
              <CardDescription>Upload a document to auto-fill form fields (Optional)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border border-dashed rounded-lg p-6 flex flex-col md:flex-row items-center gap-4 bg-slate-50 hover:bg-slate-100 transition">
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <UploadCloudIcon className="w-8 h-8" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <p className="text-sm font-medium text-slate-800">
                    Drag & drop PDF here, or choose a file
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    For demo, upload <code>sample-factory-doc.pdf</code> to auto-fill a few fields.
                  </p>
                </div>
                <label className="cursor-pointer">
                  <span className="px-4 py-2 text-sm rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors whitespace-nowrap">
                    Browse Files
                  </span>
                  <input
                    id="upload-doc"
                    type="file"
                    accept=".pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Particulars of Applicant / Occupier</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="applicantName">Applicant Name</Label>
                <Input
                  id="applicantName"
                  name="applicantName"
                  value={formData.applicantName || ''}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ownerName">Owner Name</Label>
                <Input
                  id="ownerName"
                  name="ownerName"
                  value={formData.ownerName || ''}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="applicantAddress">
                  Applicant Address
                </Label>
                <Input
                  id="applicantAddress"
                  name="applicantAddress"
                  value={formData.applicantAddress || ''}
                  onChange={handleChange}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Particulars of Factory</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="factoryName">Factory Name</Label>
                <Input
                  id="factoryName"
                  name="factoryName"
                  value={formData.factoryName || ''}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="factoryAddress">
                  Factory Address
                </Label>
                <Input
                  id="factoryAddress"
                  name="factoryAddress"
                  value={formData.factoryAddress || ''}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="factoryDistrict">District</Label>
                <Input
                  id="factoryDistrict"
                  name="factoryDistrict"
                  value={formData.factoryDistrict || ''}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="factoryTaluk">Taluk</Label>
                <Input
                  id="factoryTaluk"
                  name="factoryTaluk"
                  value={formData.factoryTaluk || ''}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="factoryVillage">Village</Label>
                <Input
                  id="factoryVillage"
                  name="factoryVillage"
                  value={formData.factoryVillage || ''}
                  onChange={handleChange}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button variant="secondary" onClick={onBack}>
              Back
            </Button>
            <Button onClick={() => onNext(formData)}>
              Save &amp; Continue
            </Button>
          </div>
        </div>

        {/* Live summary panel */}
        <Card className="border-primary/10 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-base">
              Live Application Summary
            </CardTitle>
            <CardDescription>
              Quick snapshot of the details you’ve entered so far.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-800">
            <div>
              <p className="font-semibold">Applicant</p>
              <p>{formData.applicantName || '—'}</p>
              <p className="text-xs text-slate-500">
                {formData.applicantAddress || 'Address not provided'}
              </p>
            </div>
            <div>
              <p className="font-semibold mt-2">Factory</p>
              <p>{formData.factoryName || '—'}</p>
              <p className="text-xs text-slate-500">
                {formData.factoryAddress || 'Address not provided'}
              </p>
              <p className="text-xs text-slate-500">
                {[
                  formData.factoryVillage,
                  formData.factoryTaluk,
                  formData.factoryDistrict,
                ]
                  .filter(Boolean)
                  .join(', ') || 'Location details pending'}
              </p>
            </div>
            <div className="pt-2 border-t border-primary/20 text-xs text-slate-600">
              This summary appears again on the final confirmation
              page along with your case number.
            </div>
          </CardContent>
        </Card>
      </div>
    </StepLayout>
  );
};

/* ---------- STEP 3: DOCUMENTS & PAYMENT ---------- */

const Step3_DocsPayment: React.FC<{
  onNext: (data: any) => void;
  onBack: () => void;
  currentStep: number;
}> = ({ onNext, onBack, currentStep }) => {
  const [files, setFiles] = useState<{ [key: string]: File }>({});
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentStep, setPaymentStep] = useState<
    'options' | 'processing' | 'success'
  >('options');

  const allRequiredUploaded = REQUIRED_DOCS.filter(d => d.required).every(
    d => !!files[d.id]
  );

  const totalSize = Object.values(files).reduce(
    (acc: number, file: File) => acc + file.size,
    0
  );

  const handleFileChange = (id: string, file: File | null) => {
    if (file) {
      setFiles(prev => ({ ...prev, [id]: file }));
    }
  };

  const handlePayment = () => {
    setPaymentStep('processing');
    setTimeout(() => {
      setPaymentStep('success');
      setTimeout(() => {
        setPaymentModalOpen(false);
        onNext({ files });
      }, 1500);
    }, 2000);
  };

  const totalSizeMB = (totalSize / (1024 * 1024)).toFixed(2);
  const exceedsLimit = totalSize > 3 * 1024 * 1024;

  return (
    <StepLayout
      currentStep={currentStep}
      title="Upload Documents & Pay Fees"
      subtitle="Upload mandatory plans and complete a secure online payment to submit your application."
    >
      <div className="grid grid-cols-1 lg:grid-cols-[2fr,1fr] gap-6">
        {/* Documents */}
        <Card>
          <CardHeader>
            <CardTitle>Required Documents</CardTitle>
            <CardDescription>
              Upload all the required documents in PDF format. Maximum
              total size: 3 MB.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-xs text-slate-500 flex items-center gap-3">
              <UploadCloudIcon className="w-5 h-5 text-primary" />
              <span>
                Pro tip: Name your files clearly (e.g.,{' '}
                <code>factory-site-plan.pdf</code>) to speed up
                verification.
              </span>
            </div>
            <ul className="space-y-4">
              {REQUIRED_DOCS.map(doc => (
                <li
                  key={doc.id}
                  className="flex items-center justify-between p-3 border rounded-lg bg-white"
                >
                  <div>
                    <p className="font-medium text-sm text-slate-900">
                      {doc.name}{' '}
                      {doc.required && (
                        <span className="text-red-500">*</span>
                      )}
                    </p>
                    {files[doc.id] ? (
                      <div className="text-xs text-green-600 flex items-center gap-2 mt-1">
                        <FileIcon className="w-4 h-4" />
                        <span>
                          {files[doc.id].name} (
                          {(files[doc.id]!.size / 1024).toFixed(1)} KB)
                        </span>
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500">
                        Not uploaded
                      </p>
                    )}
                  </div>
                  <label
                    htmlFor={doc.id}
                    className="cursor-pointer flex-shrink-0"
                  >
                    <div className="bg-primary text-primary-foreground text-xs px-3 py-1.5 rounded-md hover:bg-primary/90 transition-colors">
                      Choose File
                    </div>
                    <input
                      type="file"
                      id={doc.id}
                      className="hidden"
                      accept=".pdf"
                      onChange={e =>
                        handleFileChange(
                          doc.id,
                          e.target.files?.[0] || null
                        )
                      }
                    />
                  </label>
                </li>
              ))}
            </ul>
            <div className="mt-2 text-xs text-right">
              Total Size:{' '}
              <span className="font-semibold">
                {totalSizeMB} MB / 3.00 MB
              </span>
              {exceedsLimit && (
                <p className="text-red-500">
                  Total size exceeds 3 MB limit. Please remove or
                  compress files.
                </p>
              )}
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="secondary" onClick={onBack}>
              Back
            </Button>
            <Button
              onClick={() => setPaymentModalOpen(true)}
              disabled={!allRequiredUploaded || exceedsLimit}
            >
              Proceed to Payment
            </Button>
          </CardFooter>
        </Card>

        {/* Payment summary */}
        <Card className="bg-slate-50 border-slate-200">
          <CardHeader>
            <CardTitle className="text-base">
              Fee Summary (Preview)
            </CardTitle>
            <CardDescription>
              Transparent fee breakdown for this application.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-slate-800 space-y-2">
            <div className="flex justify-between">
              <span>Plan Approval Fee</span>
              <span>₹1,200</span>
            </div>
            <div className="flex justify-between">
              <span>Online Processing Charge</span>
              <span>₹200</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes</span>
              <span>₹100</span>
            </div>
            <div className="border-t pt-2 mt-2 flex justify-between font-semibold">
              <span>Total Payable</span>
              <span>₹1,500</span>
            </div>
            <p className="text-xs text-slate-500 mt-3">
              You will receive a digital receipt and payment reference
              ID immediately after successful payment.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Payment Dialog */}
      <Dialog
        open={isPaymentModalOpen}
        onOpenChange={open => {
          if (!open) setPaymentStep('options');
          setPaymentModalOpen(open);
        }}
      >
        <DialogContent>
          {paymentStep === 'options' && (
            <>
              <DialogHeader>
                <DialogTitle>Complete Payment</DialogTitle>
                <DialogDescription>
                  Choose a payment method to complete your application
                  securely.
                </DialogDescription>
              </DialogHeader>
              <div className="mt-4 space-y-3">
                <Button className="w-full justify-start">
                  Card Payment (Visa / Mastercard / RuPay)
                </Button>
                <Button
                  variant="secondary"
                  className="w-full justify-start"
                >
                  NetBanking
                </Button>
                <Button
                  variant="secondary"
                  className="w-full justify-start"
                >
                  UPI (PhonePe / GPay / BHIM)
                </Button>
              </div>
              <DialogFooter className="mt-6">
                <Button
                  variant="secondary"
                  onClick={() => setPaymentModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button onClick={handlePayment}>Pay ₹1,500</Button>
              </DialogFooter>
            </>
          )}
          {paymentStep === 'processing' && (
            <div className="text-center p-8">
              <SpinnerIcon className="w-12 h-12 text-primary mx-auto animate-spin" />
              <p className="mt-4 text-lg font-medium">
                Processing Payment...
              </p>
              <p className="text-sm text-slate-500 mt-1">
                Please do not close this window.
              </p>
            </div>
          )}
          {paymentStep === 'success' && (
            <div className="text-center p-8">
              <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto" />
              <p className="mt-4 text-xl font-semibold">
                Payment Successful!
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Finalising your application and generating case
                number...
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </StepLayout>
  );
};

/* ---------- STEP 4: CONFIRMATION ---------- */

const Step4_Confirmation: React.FC<{
  caseNumber: string;
  formData: any;
  currentStep: number;
}> = ({ caseNumber, formData, currentStep }) => {
  const navigate = useNavigate();
  return (
    <StepLayout
      currentStep={currentStep}
      title="Application Submitted"
      subtitle="Your application has been successfully submitted and is now in the review queue."
    >
      <div className="max-w-2xl mx-auto text-center space-y-6 py-6">
        <CheckCircleIcon className="w-20 h-20 text-green-500 mx-auto" />
        <div>
          <h2 className="text-3xl font-bold mt-2">
            Application Submitted Successfully!
          </h2>
          <p className="mt-2 text-slate-600">
            Your application for plan approval has been submitted.
            You’ll receive email updates at each stage of processing.
          </p>
        </div>

        <div className="mt-4 p-6 bg-primary/5 border border-primary/20 rounded-lg text-left">
          <p className="text-sm text-primary font-semibold">
            Your Case Number
          </p>
          <p className="text-2xl font-mono font-bold tracking-wider">
            {caseNumber}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Keep this case number handy for tracking status or
            communication with the department.
          </p>
        </div>

        <div className="mt-4 text-left space-y-1 text-sm text-slate-800">
          <h3 className="font-semibold mb-1">Summary:</h3>
          <p>
            <strong>Factory Name:</strong>{' '}
            {formData.factoryName || '—'}
          </p>
          <p>
            <strong>Applicant:</strong>{' '}
            {formData.applicantName || '—'}
          </p>
          <p>
            <strong>Region:</strong> {formData.region || '—'}
          </p>
        </div>

        <div className="pt-4">
          <Button onClick={() => navigate('/home')}>
            Back to Home
          </Button>
        </div>
      </div>
    </StepLayout>
  );
};

/* ---------- ROOT FLOW COMPONENT ---------- */

const ApprovalOfPlansFlow: React.FC = () => {
  const [step, setStep] = useState(1);
  const [flowData, setFlowData] = useState<any>({});
  const [caseNumber, setCaseNumber] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    const savedData = localStorage.getItem('form1Data');
    if (savedData) {
      setFlowData(JSON.parse(savedData));
    } else {
      setFlowData({
        applicantName: user?.name,
        applicantAddress: '123 Main St, Bengaluru',
      });
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('form1Data', JSON.stringify(flowData));
  }, [flowData]);

  const handleNext = (data: any) => {
    setFlowData((prev: any) => ({ ...prev, ...data }));
    setStep(s => s + 1);
  };

  const handleBack = () => {
    setStep(s => s - 1);
  };

  const handleFinalSubmit = (data: any) => {
    const finalData = { ...flowData, ...data };
    setFlowData(finalData);

    // Generate case number
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const rand = Math.floor(100000 + Math.random() * 900000);
    const newCaseNumber = `FBIS-${yyyy}${mm}${dd}-${rand}`;

    setCaseNumber(newCaseNumber);

    console.log('Final Application Data:', finalData);
    console.log('Generated Case Number:', newCaseNumber);

    setStep(4);
    localStorage.removeItem('form1Data');
  };

  switch (step) {
    case 1:
      return (
        <Step1_RegionSelection
          onNext={handleNext}
          currentStep={step}
        />
      );
    case 2:
      return (
        <Step2_MainForm
          onNext={handleNext}
          onBack={handleBack}
          initialData={flowData}
          currentStep={step}
        />
      );
    case 3:
      return (
        <Step3_DocsPayment
          onNext={handleFinalSubmit}
          onBack={handleBack}
          currentStep={step}
        />
      );
    case 4:
      return (
        <Step4_Confirmation
          caseNumber={caseNumber}
          formData={flowData}
          currentStep={step}
        />
      );
    default:
      return (
        <Step1_RegionSelection
          onNext={handleNext}
          currentStep={1}
        />
      );
  }
};

export default ApprovalOfPlansFlow;
