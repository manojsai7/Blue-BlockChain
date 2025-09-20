terraform {
  required_version = ">= 1.5.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = ">= 5.0"
    }
  }
}

provider "aws" {
  region = var.region
}

# Placeholder: add resources (RDS, ECS/EKS/Lambda) when moving beyond free-tier previews.
# For now, use Railway/Render/Supabase free tiers per README.
