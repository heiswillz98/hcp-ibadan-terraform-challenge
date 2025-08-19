
resource "random_string" "site_suffix" {
  length  = 8
  special = false
  upper   = false
}


resource "netlify_site" "site" {
  name = "${var.site_name}-${random_string.site_suffix.result}"
}
