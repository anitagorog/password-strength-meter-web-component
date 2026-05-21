import { LitElement, html } from 'https://esm.sh/lit';
import { passwordStrengthStyles } from './password-strength-meter.styles.js';
import { translations } from './password-strength-meter.translations.js';

export class PasswordStrengthMeter extends LitElement {
  static styles = passwordStrengthStyles;

  static properties = {
    password: { type: String },
    strength: { type: Number, reflect: true }, 
    statusText: { type: String },
    lang: { type: String, reflect: true },
    hidePassword: { type: Boolean, state: true },
    metrics: { type: Object, state: true }
  };
  
  constructor() {
    super();
    this.password = '';
    this.strength = 0;
    this.lang = 'en';
    this.hidePassword = true;
    this.statusText = '';
    this.metrics = { hasLength: false, hasUpperAndLower: false, hasNumber: false, hasSpecialChar: false };
  }

  willUpdate(changedProperties) {
    if (changedProperties.has('lang') || changedProperties.has('password')) {
      this._checkStrength();
    }
  }

  _getWords() {
    return translations[this.lang] || translations['en'];
  }

  _handleInput(input) {
    this.password = input.target.value;
    this._dispatchChangeEvent();
  }

  _toggleVisibility() {
    this.hidePassword = !this.hidePassword;
  }

  _generatePassword() {
    const chars = {
      lower: 'abcdefghijklmnopqrstuvwxyz',
      upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
      num: '0123456789',
      spec: '!@#$%^&*()_+~`|}{[]:;?><,./-'
    };
    
    const pool = chars.lower + chars.upper + chars.num + chars.spec;
    const getRandomChar = (set) => set[crypto.getRandomValues(new Uint32Array(1))[0] % set.length];
    
    let generated = [
      getRandomChar(chars.lower),
      getRandomChar(chars.upper),
      getRandomChar(chars.num),
      getRandomChar(chars.spec)
    ];
    
    for (let i = 0; i < 10; i++) {
      generated.push(getRandomChar(pool));
    }
    
    this.password = generated.sort(() => 0.5 - crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296).join('');
    this._dispatchChangeEvent();
  }

  _dispatchChangeEvent() {
    this.dispatchEvent(new CustomEvent('strength-changed', {
      detail: { password: this.password, strength: this.strength },
      bubbles: true,
      composed: true
    }));
  }

  _checkStrength() {
    const pass = this.password;
    const words = this._getWords();
    
    if (!pass) {
      this.strength = 0;
      this.statusText = words.empty;
      this.metrics = { hasLength: false, hasUpperAndLower: false, hasNumber: false, hasSpecialChar : false };
      return;
    }

    this.metrics = {
      hasLength: pass.length >= 8,
      hasUpperAndLower: /[A-Z]/.test(pass) && /[a-z]/.test(pass),
      hasNumber: /[0-9]/.test(pass),
      hasSpecialChar: /[^A-Za-z0-9]/.test(pass)
    };

    let score = 0;
    if (this.metrics.hasLength) score++;
    if (this.metrics.hasUpperAndLower) score++;
    if (this.metrics.hasNumber) score++;
    if (this.metrics.hasSpecialChar) score++;

    if (pass.length < 6) {
      this.strength = 1;
      this.statusText = words.veryWeak;
    } else {
      switch (score) {
        case 0:
        case 1:
          this.strength = 1;
          this.statusText = words.veryWeak;
          break;
        case 2:
          this.strength = 2;
          this.statusText = words.weak;
          break;
        case 3:
          this.strength = 3;
          this.statusText = words.medium;
          break;
        case 4:
          this.strength = 4;
          this.statusText = words.strong;
          break;
      }
    }
  }

  _getSuggestion(words) {
    if (this.strength === 0) return '';
    if (!this.metrics.hasLength) return words.tipLength;
    if (!this.metrics.hasUpperAndLower) return words.tipUpperAndLower;
    if (!this.metrics.hasNumber) return words.tipNumber;
    if (!this.metrics.hasSpecialChar) return words.tipSpecialChar;
    
    return words.tipSecure;
  }

  render() {
    const words = this._getWords();
    const { hasLength, hasUpperAndLower, hasNumber, hasSpecialChar } = this.metrics;

    return html`
      <div class="input-wrapper">
        <div class="input-title">${words.title}</div> 
        <div class="field-container">
          <input 
            type="${this.hidePassword ? 'password' : 'text'}" 
            .value=${this.password} 
            @input=${this._handleInput}
            placeholder="${words.placeholder}"
          />
          <div class="actions-container">
            <button class="icon-btn" @click=${this._generatePassword} type="button" title="${words.generateTooltip}">
              ⚿
            </button>
            <button class="icon-btn" @click=${this._toggleVisibility} type="button">
              ${this.hidePassword ? '👁' : '🙈'}
            </button>
          </div>
        </div>
      </div>
      
      <div class="meter-container lvl-${this.strength}">
        <div class="meter-segment seg-0"></div>
        <div class="meter-segment seg-1"></div>
        <div class="meter-segment seg-2"></div>
        <div class="meter-segment seg-3"></div>
      </div>
      
      <div class="status-container">
        <span class="text-label text-${this.strength}">
          ${words.security}: ${this.statusText}
        </span>
      </div>

      <div class="suggestion-text">${this._getSuggestion(words)}</div>

      <ul class="checklist">
        <li class="${hasLength ? 'valid' : 'invalid'}">
          <span>${hasLength ? '✓' : '✗'}</span> ${words.reqLength}
        </li>
        <li class="${hasUpperAndLower ? 'valid' : 'invalid'}">
          <span>${hasUpperAndLower ? '✓' : '✗'}</span> ${words.reqUpperAndLower}
        </li>
        <li class="${hasNumber ? 'valid' : 'invalid'}">
          <span>${hasNumber ? '✓' : '✗'}</span> ${words.reqNumber}
        </li>
        <li class="${hasSpecialChar ? 'valid' : 'invalid'}">
          <span>${hasSpecialChar ? '✓' : '✗'}</span> ${words.reqSpecialChar}
        </li>
      </ul>
    `;
  }
}

customElements.define('password-strength-meter', PasswordStrengthMeter);