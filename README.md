# HCP Ibadan - Netlify Site with Terraform

A simple, unique website deployed on Netlify using Terraform with remote state management in HCP Terraform (Terraform Cloud).

## 🌟 What Makes This Unique

This project creates a **HCP Ibadan Community Hub** - a landing page showcasing the HashiCorp User Group in Ibadan, Nigeria. The site features:
- Dynamic content that changes on each deployment
- Modern, responsive design
- Community-focused information
- Integration with HCP Terraform for state management

## 📋 Prerequisites

Before you begin, ensure you have:

- **Terraform** (version >= 1.0)
- **Git** installed
- **Netlify account** with Personal Access Token
- **HCP Terraform account** (free tier works)

## 🔧 Setup Instructions

### 1. Clone and Navigate
```bash
git clone <your-repo-url>
cd hcpibadan
```

### 2. HCP Terraform Setup

1. Create a free account at [HCP Terraform](https://portal.cloud.hashicorp.com/)
2. Create a new organization (e.g., "my-org")
3. Create a new workspace (e.g., "hcp-ibadan-netlify")
4. Note your organization name and workspace name

### 3. Netlify Setup

1. Create a free account at [Netlify](https://netlify.com/)
2. Go to User Settings → Applications → Personal access tokens
3. Generate a new token with appropriate permissions
4. Note your token

### 4. Configure HCP Terraform Variables

In your HCP Terraform workspace, add the following variables:

**Required Variables:**
- `netlify_token` (sensitive) - Your Netlify Personal Access Token

**Optional Variables:**
- `site_name` - Name for your Netlify site (default: "hcp-ibadan-hub")
- `site_description` - Description of your site
- `custom_domain` - Custom domain (optional)

**How to add variables in HCP Terraform:**
1. Go to your workspace in HCP Terraform
2. Navigate to "Variables" tab
3. Click "Add variable"
4. Set `netlify_token` as sensitive variable with your token value

### 5. Configure HCP Terraform Connection

Update the `environments/prod/backend.tf` file with your HCP Terraform details:
```hcl
terraform {
  cloud {
    organization = "your-org-name"
    workspaces {
      name = "your-workspace-name"
    }
  }
}
```

## 🚀 Running the Project

### Navigate to the Production Environment
```bash
cd environments/prod
```

### Initialize Terraform
```bash
terraform init
```

### Plan the Deployment
```bash
terraform plan
```

### Apply the Configuration
```bash
terraform apply
```

### Review Outputs
After successful deployment, Terraform will output:
- **site_url**: Your live Netlify site URL
- **site_name**: The name of your Netlify site

## 📁 Project Structure

```
hcpibadan/
├── README.md                    # This file
├── .gitignore                  # Git ignore file
├── modules/                    # Reusable Terraform modules
│   └── netlify-site/          # Netlify site module
│       ├── main.tf            # Module resources
│       ├── variables.tf       # Module variables
│       ├── outputs.tf         # Module outputs
│       └── versions.tf        # Module version constraints
├── environments/              # Environment-specific configurations
│   └── prod/                 # Production environment
│       ├── main.tf           # Environment resources
│       ├── variables.tf      # Environment variables
│       ├── outputs.tf        # Environment outputs
│       ├── providers.tf      # Provider configuration
│       ├── backend.tf        # Backend configuration
│       └── terraform.tfvars  # Environment-specific values
└── site/                     # Static website files
    ├── index.html            # Main page
    ├── styles.css            # Styling
    └── script.js             # JavaScript functionality
```

## 🔐 Security Notes

- Never commit your `NETLIFY_TOKEN` to version control
- The `.gitignore` file excludes sensitive files
- All secrets are managed through environment variables

## 🎯 Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `site_name` | Name for your Netlify site | `"hcp-ibadan-hub"` | No |
| `site_description` | Description of your site | `"HashiCorp User Group Ibadan Community Hub"` | No |

## 📸 Screenshots

### Successful Terraform Apply
![Terraform Apply Success](screenshots/apply.png)

### Live Website
![HCP Ibadan Community Hub](screenshots/live-website.png)

*Screenshot shows successful deployment of HCP Ibadan Community Hub infrastructure*

## 🔗 Live Site

**🌐 Your HCP Ibadan Community Hub is live at:**
**https://hcp-ibadan-hub-x0eae2kt.netlify.app**

Visit the site to see the beautiful HCP Ibadan Community Hub in action!


## 📝 Blog Post

Check out our blog post about this project: *[Link to your blog post]*

---

**Built with ❤️ by the HCP Ibadan Community**
