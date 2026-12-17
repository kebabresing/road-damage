export type TabKey = "inspect" | "analytics" | "about";
export type ModelChoice = "compare" | "efficientnet_v2_s" | "resnet50" | "convnext_tiny";
export type SeverityLevel = "safe" | "medium" | "high" | "critical";

export interface ClassMeta {
  code: string;
  label_id: string;
  label_en: string;
  severity: string;
  severity_level: SeverityLevel;
  color: string;
  description: string;
  recommendation: string;
}

export interface ModelMeta {
  display_name: string;
  filename: string;
  description: string;
}

export interface MetaResponse {
  img_size: number;
  class_names: string[];
  class_info: Record<string, ClassMeta>;
  model_registry: Record<string, ModelMeta>;
}

export interface HealthModelStatus {
  display_name: string;
  loaded: boolean;
  filename: string;
  metadata: Record<string, unknown>;
}

export interface HealthResponse {
  status: string;
  device: string;
  models: Record<string, HealthModelStatus>;
  any_loaded: boolean;
  classes: string[];
}

export interface SampleItem {
  filename: string;
  url: string;
  thumb_url?: string;
  class_name: string;
  code: string;
  label: string;
}

export interface ClassProbability {
  class_name: string;
  code: string;
  label_id: string;
  probability: number;
  percent: number;
  color: string;
}

export interface ModelPrediction {
  model_name: string;
  display_name: string;
  predicted_class: string;
  code: string;
  label_id: string;
  label_en: string;
  confidence: number;
  severity: string;
  severity_level: SeverityLevel;
  color: string;
  description: string;
  recommendation: string;
  inference_ms: number;
  probabilities: ClassProbability[];
  images: {
    original: string;
    heatmap: string;
    overlay: string;
  };
}

export interface EnsemblePrediction {
  predicted_class: string;
  code: string;
  label_id: string;
  label_en: string;
  confidence: number;
  severity: string;
  severity_level: SeverityLevel;
  num_models: number;
  agreement: boolean;
  probabilities: ClassProbability[];
}

export interface PredictResponse {
  mode: ModelChoice;
  results: Record<string, ModelPrediction>;
  ensemble: EnsemblePrediction | null;
  warnings: string[];
}

export interface PerClassMetric {
  precision: number;
  recall: number;
  f1_score: number;
  support: number;
}

export interface ModelMetricsSummary {
  display_name: string;
  accuracy: number;
  macro_precision: number;
  macro_recall: number;
  macro_f1: number;
  weighted_f1: number;
  params_millions: number;
  checkpoint_mb: number;
  cpu_latency_ms: number;
  train_minutes?: number;
  confusion_matrix: number[][];
  per_class: Record<string, PerClassMetric>;
}

export interface DatasetSplitStats {
  scanned_frames: number;
  saved_crops: Record<string, number>;
  total_saved: number;
  countries_seen?: Record<string, number>;
}

export interface DatasetStats {
  source?: string;
  external_source?: string;
  total_saved: number;
  splits: {
    train?: DatasetSplitStats;
    val?: DatasetSplitStats;
    test?: DatasetSplitStats;
  };
  external_added?: {
    train?: Record<string, number>;
    val?: Record<string, number>;
    test?: Record<string, number>;
  };
}

export interface MetricsResponse {
  available: boolean;
  charts: Record<string, string>;
  dataset?: {
    name: string;
    train_total: number;
    val_total: number;
    test_total: number;
    total_images: number;
    num_classes: number;
    classes: string[];
  };
  dataset_stats?: DatasetStats;
  models?: Record<string, ModelMetricsSummary>;
  error?: string;
}
