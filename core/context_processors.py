from .business import get_site_settings
from .seo import breadcrumb_schema, organization_schema, schema_json, website_schema


def site_context(request):
    return {
        'site_settings': get_site_settings(),
        'organization_schema_json': schema_json(
            organization_schema(request),
            website_schema(request),
            breadcrumb_schema(request),
        ),
    }
