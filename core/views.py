from django.contrib import messages
from django.db import models
from django.shortcuts import redirect, render

from drivers.models import DriverProfile
from services.models import Service, ServiceCategory

from .business import get_site_settings
from .forms import ContactForm
from .models import Testimonial
from .seo import faq_schema


FAQ_ITEMS = (
    {
        'question': 'What is a driver-on-call service?',
        'answer': (
            'A driver-on-call service provides a professional driver for your own '
            'car. You keep your vehicle and travel with a driver who handles the '
            'drive, so you can rest, work, or spend time with family on the way.'
        ),
    },
    {
        'question': 'Which areas do you serve in Kerala?',
        'answer': (
            'Our primary route is Kottakkal to Kozhikode. We also take driver '
            'service enquiries in Kozhikode/Calicut, Malappuram, Tirur, Feroke, '
            'Ramanattukara, Kondotty, Kunnamangalam, Beypore and Ernakulam/Kochi. '
            'Coverage depends on the trip and driver availability, so please contact us to confirm.'
        ),
    },
    {
        'question': 'Do I need to provide the car?',
        'answer': (
            'Yes. Call Driver Agency provides a driver for your own car. We are not a '
            'car rental company. This lets you travel in your own vehicle with a '
            'professional driver at the wheel.'
        ),
    },
    {
        'question': 'How do I request a driver?',
        'answer': (
            'You can call or WhatsApp us, or submit a booking request with your pickup, '
            'destination, service and preferred time. Our team will confirm availability and next steps.'
        ),
    },
    {
        'question': 'Can I book a driver for the Kottakkal to Kozhikode route?',
        'answer': (
            'Yes, subject to availability. Kottakkal to Kozhikode is one of our most requested routes. '
            'Share your pickup point, destination and travel time so we can confirm a suitable driver.'
        ),
    },
    {
        'question': 'Are drivers verified?',
        'answer': (
            'Drivers register with licence and profile details, and our team reviews profiles before coordinating trips. '
            'If you have specific trip requirements, contact us before booking.'
        ),
    },
    {
        'question': 'How is the fare calculated?',
        'answer': (
            'The fare depends on the service you choose. The listed service price is shown during booking before you confirm. '
            'If you need help selecting the right service, contact our team.'
        ),
    },
    {
        'question': 'Can I book airport, outstation, or family function trips?',
        'answer': (
            'Yes, subject to availability. We handle local trips, airport transfers, outstation travel, hospital visits and family functions. '
            'Share your trip details and we will confirm the best available option.'
        ),
    },
)


def _faq_schema(items):
    payload = json.dumps(
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            'mainEntity': [
                {
                    '@type': 'Question',
                    'name': item['question'],
                    'acceptedAnswer': {
                        '@type': 'Answer',
                        'text': item['answer'],
                    },
                }
                for item in items
            ],
        },
        ensure_ascii=False,
        separators=(',', ':'),
    )
    return payload.replace('<', '\\u003c')


def home(request):
    services = Service.objects.filter(is_active=True).select_related('category')[:6]
    testimonials = Testimonial.objects.filter(is_approved=True)[:6]
    settings = get_site_settings()
    return render(request, 'core/home.html', {
        'services': services,
        'testimonials': testimonials,
        'settings': settings,
        'faq_items': FAQ_ITEMS[:3],
    })


def about(request):
    settings = get_site_settings()
    return render(request, 'core/about.html', {
        'settings': settings,
    })


def services(request):
    categories = ServiceCategory.objects.filter(
        services__is_active=True
    ).prefetch_related(
        models.Prefetch('services', queryset=Service.objects.filter(is_active=True))
    ).distinct()
    return render(request, 'core/services.html', {
        'categories': categories,
    })


def drivers(request):
    driver_list = DriverProfile.objects.filter(
        is_available=True
    ).select_related('user').prefetch_related('vehicles')
    return render(request, 'core/drivers.html', {
        'drivers': driver_list,
    })


def contact(request):
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, 'Message sent successfully! We will get back to you soon.')
            return redirect('core:contact')
    else:
        form = ContactForm()
    settings = get_site_settings()
    return render(request, 'core/contact.html', {
        'form': form,
        'settings': settings,
    })


def service_areas(request):
    return render(request, 'core/service_areas.html', {
        'settings': get_site_settings(),
    })


def kottakkal_to_kozhikode(request):
    services = Service.objects.filter(is_active=True).select_related('category')[:6]
    return render(request, 'core/kottakkal_to_kozhikode.html', {
        'settings': get_site_settings(),
        'services': services,
        'faq_items': FAQ_ITEMS[:4],
        'faq_schema_json': faq_schema(FAQ_ITEMS[:4]),
    })


def faq(request):
    return render(request, 'core/faq.html', {
        'settings': get_site_settings(),
        'faq_items': FAQ_ITEMS,
        'faq_schema_json': faq_schema(FAQ_ITEMS),
    })
