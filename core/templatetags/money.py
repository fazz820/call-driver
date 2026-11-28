from decimal import Decimal, InvalidOperation, ROUND_HALF_UP

from django import template

register = template.Library()


def _indian_grouping(integer_text):
    if len(integer_text) <= 3:
        return integer_text
    last_three = integer_text[-3:]
    remaining = integer_text[:-3]
    groups = []
    while remaining:
        groups.insert(0, remaining[-2:])
        remaining = remaining[:-2]
    return ','.join(groups + [last_three])


@register.filter(name='inr')
def inr(value):
    """Format a decimal amount as Indian rupees without changing its value."""
    if value in (None, ''):
        return '₹0.00'
    try:
        amount = Decimal(str(value)).quantize(
            Decimal('0.01'), rounding=ROUND_HALF_UP
        )
    except (InvalidOperation, ValueError, TypeError):
        return '₹0.00'

    sign = '-' if amount < 0 else ''
    amount = abs(amount)
    integer_part, fractional_part = f'{amount:.2f}'.split('.')
    return f'{sign}₹{_indian_grouping(integer_part)}.{fractional_part}'
