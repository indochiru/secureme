import { calculatePasswordStrength } from '../services/password-generator';

const createStrengthMeter = (target: HTMLInputElement): HTMLElement => {
  const meter = document.createElement('div');
  meter.style.position = 'absolute';
  meter.style.zIndex = '9999';
  meter.style.padding = '5px';
  meter.style.backgroundColor = '#f0f0f0';
  meter.style.border = '1px solid #ccc';
  meter.style.borderRadius = '3px';
  meter.style.fontSize = '12px';
  meter.style.color = '#333';
  meter.style.display = 'none';
  document.body.appendChild(meter);
  return meter;
};

const updateMeterPosition = (target: HTMLInputElement, meter: HTMLElement) => {
  const rect = target.getBoundingClientRect();
  meter.style.top = `${window.scrollY + rect.bottom}px`;
  meter.style.left = `${window.scrollX + rect.left}px`;
};

const handlePasswordInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  let meter = document.getElementById(`strength-meter-${target.id}`) as HTMLElement;

  if (!meter) {
    meter = createStrengthMeter(target);
    meter.id = `strength-meter-${target.id}`;
  }

  if (target.value.length > 0) {
    const strength = calculatePasswordStrength(target.value);
    meter.textContent = `Strength: ${strength}`;
    meter.style.display = 'block';
    updateMeterPosition(target, meter);
  } else {
    meter.style.display = 'none';
  }
};

const addListeners = () => {
  document.querySelectorAll('input[type="password"]').forEach((input, index) => {
    const inputElement = input as HTMLInputElement;
    if (!inputElement.id) {
      inputElement.id = `password-input-${index}`;
    }
    inputElement.addEventListener('input', handlePasswordInput);
  });
};

addListeners();

// Also handle dynamically added password fields
const observer = new MutationObserver(addListeners);
observer.observe(document.body, { childList: true, subtree: true });
