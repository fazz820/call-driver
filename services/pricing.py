from decimal import Decimal, ROUND_HALF_UP

REGULAR_SERVICE_PRICE = Decimal('600.00')
VIP_SERVICE_PRICE = Decimal('1000.00')
FULL_DAY_RENTAL_PRICE = Decimal('1500.00')
HALF_DAY_RENTAL_PRICE = Decimal('900.00')
CURRENCY_QUANTUM = Decimal('0.01')
VIP_SERVICE_SLUGS = frozenset({
    'club-vip-dropoff',
    'vip-client-transport',
})
FIXED_SERVICE_PRICE_OVERRIDES = {
    'club-vip-dropoff': VIP_SERVICE_PRICE,
    'vip-client-transport': VIP_SERVICE_PRICE,
    'full-day-rental': FULL_DAY_RENTAL_PRICE,
    'full-day-driver': FULL_DAY_RENTAL_PRICE,
    'half-day-rental': HALF_DAY_RENTAL_PRICE,
    'half-day-driver': HALF_DAY_RENTAL_PRICE,
}


def as_money(value):
    return Decimal(value).quantize(CURRENCY_QUANTUM, rounding=ROUND_HALF_UP)


def service_price(service):
    slug = service.get('slug') if isinstance(service, dict) else getattr(service, 'slug', None)
    return as_money(FIXED_SERVICE_PRICE_OVERRIDES.get(slug, REGULAR_SERVICE_PRICE))


def calculate_booking_prices(service, distance_km=None):
    price = service_price(service)
    return price, as_money(Decimal('0.00')), price
