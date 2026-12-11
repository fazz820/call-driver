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
            'car. You keep your vehicle while the driver handles the journey, so '
            'you can relax, work, or spend time with your family on the way.'
        ),
    },
    {
        'question': 'Which areas do you serve in Kerala?',
        'answer': (
            'We focus on Kozhikode (Calicut), Kottakkal, Tirur and Ernakulam '
            '(Kochi), and also handle enquiries in nearby areas including Malappuram. '
            'Coverage depends on the date, time and driver availability, so please '
            'contact us to confirm your trip before making plans.'
        ),
    },
    {
        'question': 'Do I need to provide the car?',
        'answer': (
            'Yes. Call Driver Agency provides a professional driver for your own '
            'car. Car rental enquiries are handled separately for weekly and '
            'monthly periods only.'
        ),
    },
    {
        'question': 'How do I request a driver?',
        'answer': (
            'Call or WhatsApp us, or submit a booking request with your pickup, '
            'destination, preferred service and travel time. Our team will confirm '
            'availability and the next steps with you.'
        ),
    },
    {
        'question': 'Which driver services can I request?',
        'answer': (
            'You can enquire about call driver, personal driver, temporary driver, '
            'wedding driver, valet parking, airport pickup and drop, patient '
            'pickup and drop, family trip and outstation driver services.'
        ),
    },
    {
        'question': 'Are drivers verified?',
        'answer': (
            'Drivers register with licence and profile details, and our team '
            'reviews profiles before coordinating trips. Tell us about any '
            'specific trip requirements when you enquire.'
        ),
    },
    {
        'question': 'How is the fare calculated?',
        'answer': (
            'Each listed service has a fixed price shown during booking before '
            'you confirm. If you are unsure which service fits your trip, contact '
            'our team for guidance.'
        ),
    },
    {
        'question': 'Can I book a weekly or monthly car rental?',
        'answer': (
            'Yes, enquiries for weekly and monthly car rental are handled '
            'separately from driver-on-call bookings. Availability, vehicle and '
            'pricing are confirmed by our team after you enquire.'
        ),
    },
)


def home(request):
    services = Service.objects.filter(is_active=True).select_related('category')[:6]
    testimonials = Testimonial.objects.filter(is_approved=True)[:6]
    return render(request, 'core/home.html', {
        'services': services,
        'testimonials': testimonials,
        'settings': get_site_settings(),
        'faq_items': FAQ_ITEMS[:4],
    })


def about(request):
    return render(request, 'core/about.html', {
        'settings': get_site_settings(),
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
    return render(request, 'core/contact.html', {
        'form': form,
        'settings': get_site_settings(),
    })


def service_areas(request):
    return render(request, 'core/service_areas.html', {
        'settings': get_site_settings(),
    })


def kottakkal_to_kozhikode(request):
    return redirect('core:service_areas', permanent=True)


def car_rental(request):
    return render(request, 'core/car_rental.html', {
        'settings': get_site_settings(),
    })


def terms(request):
    return render(request, 'core/terms.html', {
        'settings': get_site_settings(),
    })


def faq(request):
    return render(request, 'core/faq.html', {
        'settings': get_site_settings(),
        'faq_items': FAQ_ITEMS,
        'faq_schema_json': faq_schema(FAQ_ITEMS),
    })
