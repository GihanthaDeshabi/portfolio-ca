export interface Report {
  id:          string;
  title:       string;
  subtitle:    string | null;
  description: string | null;
  file_url:    string;
  file_path:   string;
  file_type:   "pdf" | "xlsx";
  published:   boolean;
  created_at:  string;
  updated_at:  string;
}

export interface ContactSubmission {
  id:         string;
  name:       string;
  email:      string;
  subject:    string;
  message:    string;
  created_at: string;
}

export interface NewsletterSubscriber {
  id:         string;
  email:      string;
  created_at: string;
}
