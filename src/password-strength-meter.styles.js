import { css } from 'https://esm.sh/lit';

export const passwordStrengthStyles = css`
  :host { 
    display: block; 
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    max-width: 360px; 
    margin: 15px 0;
    padding: 20px;
    border-radius: 10px;
    background: #ffffff;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
  }
  
  .input-wrapper { 
    display: flex; 
    flex-direction: column; 
    margin-bottom: 12px; 
  }
  
  .input-title { 
    font-size: 1.05rem; 
    font-weight: 500; 
    margin-bottom: 10px; 
    color: #2c3e50; 
  }

  .field-container {
    position: relative;
    display: flex;
    align-items: center;
  }
  
  input { 
    width: 100%;
    padding: 12px 75px 12px 12px; 
    border: 1px solid #e2e8f0; 
    border-radius: 8px; 
    font-size: 0.95rem; 
    color: #1a202c;
    background-color: #f8fafc;
    transition: all 0.2s ease-in-out;
    box-sizing: border-box;
  }

  input:focus {
    outline: none;
    border-color: #cbd5e1;
    background-color: #ffffff;
  }

  .actions-container {
    position: absolute;
    right: 8px;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .icon-btn {
    background: none;
    border: none;
    cursor: pointer;
    color: #94a3b8;
    padding: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
    transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275), color 0.15s ease;
    user-select: none;
  }

  .icon-btn:hover {
    color: #475569;
    transform: scale(1.12);
  }

  .icon-btn:active {
    transform: scale(0.95);
  }
  
  .meter-container {
    display: flex;
    gap: 5px;
    margin-top: 12px;
  }

  .meter-segment { 
    height: 5px; 
    flex: 1;
    background-color: #f1f5f9; 
    border-radius: 10px; 
    transition: background-color 0.4s cubic-bezier(0.4, 0, 0.2, 1); 
  }
  
  .lvl-1 .seg-0 { background-color: #fca5a5; }
  .lvl-2 .seg-0, .lvl-2 .seg-1 { background-color: #fdba74; }
  .lvl-3 .seg-0, .lvl-3 .seg-1, .lvl-3 .seg-2 { background-color: #fde047; }
  .lvl-4 .seg-0, .lvl-4 .seg-1, .lvl-4 .seg-2, .lvl-4 .seg-3 { background-color: #86efac; }

  .status-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.85rem; 
    margin-top: 10px; 
    font-weight: 500; 
  }

  .text-label {
    display: inline-block;
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }
  
  .lvl-1 .text-label, .lvl-2 .text-label, .lvl-3 .text-label, .lvl-4 .text-label {
    animation: pop 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }
  
  .text-0 { color: #94a3b8; }
  .text-1 { color: #f87171; } 
  .text-2 { color: #fb923c; } 
  .text-3 { color: #eab308; } 
  .text-4 { color: #4ade80; }

  .suggestion-text {
    font-size: 0.8rem;
    color: #64748b;
    margin-top: 5px;
    min-height: 1.2rem;
    transition: color 0.2s ease;
  }

  .checklist {
    margin-top: 16px;
    padding-top: 14px;
    border-top: 1px dashed #e2e8f0;
    list-style: none;
    padding-left: 0;
  }

  .checklist li {
    font-size: 0.8rem;
    margin-bottom: 6px;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: all 0.3s ease;
  }

  .checklist li.valid {
    animation: pulseCheck 0.3s ease;
  }

  .valid { color: #10b981; font-weight: 500; }
  .invalid { color: #94a3b8; }

  @keyframes pop {
    0% { transform: scale(0.92); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
  }

  @keyframes pulseCheck {
    0% { transform: translateX(0); }
    50% { transform: translateX(4px); color: #22c55e; }
    100% { transform: translateX(0); }
  }
`;