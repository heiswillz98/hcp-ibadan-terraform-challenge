#!/bin/bash

# HCP Ibadan - Terraform Deployment Script
# This script helps deploy the Netlify site using Terraform

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if we're in the right directory
if [ ! -f "README.md" ]; then
    print_error "Please run this script from the project root directory"
    exit 1
fi

# Check if we're in the right directory
if [ ! -f "README.md" ]; then
    print_error "Please run this script from the project root directory"
    exit 1
fi

print_status "📝 Note: Make sure you've configured the netlify_token variable in your HCP Terraform workspace"

print_status "🚀 Starting HCP Ibadan deployment..."

# Navigate to the production environment
print_status "📁 Navigating to production environment..."
cd environments/prod

# Check if backend.tf has been configured
if grep -q "your-org-name" backend.tf; then
    print_warning "Please update backend.tf with your HCP Terraform organization and workspace details"
    print_status "Edit backend.tf and replace 'your-org-name' and 'your-workspace-name' with your actual values"
    exit 1
fi

# Initialize Terraform
print_status "🔧 Initializing Terraform..."
terraform init

# Plan the deployment
print_status "📋 Planning deployment..."
terraform plan

# Ask for confirmation
echo
read -p "Do you want to proceed with the deployment? (y/N): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    print_warning "Deployment cancelled by user"
    exit 0
fi

# Apply the configuration
print_status "🚀 Applying Terraform configuration..."
terraform apply -auto-approve

# Get the outputs
print_status "📊 Deployment completed! Here are the outputs:"
echo
terraform output

print_success "🎉 Deployment successful!"
print_status "Your site should be live in a few minutes."
print_status "Check the site_url output above for your live site URL."

# Return to root directory
cd ../..

print_status "✅ Deployment script completed successfully!"
