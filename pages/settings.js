function renderSettings() {
  return `
  <div class="page-header">
    <h2>Settings</h2>
    <p>Manage your career campaign preferences.</p>
  </div>
  <div class="page-content">
    <div class="grid-sidebar">
      <div>
        <div class="card section-gap">
          <div class="card-title">Public Profile</div>
          <p style="font-size:13px;color:var(--on-surface-secondary);margin-bottom:16px">This information will be used to tailor your AI resume generations.</p>
          <div class="grid-2" style="margin-bottom:20px">
            <div class="form-group"><label class="form-label">Full Name</label><input class="form-input" value="Alex Carter"></div>
            <div class="form-group"><label class="form-label">Job Title</label><input class="form-input" value="Senior UX Designer"></div>
          </div>
          <div class="grid-2" style="margin-bottom:20px">
            <div class="form-group"><label class="form-label">Location</label><input class="form-input" value="San Francisco, CA"></div>
            <div class="form-group"><label class="form-label">Experience Level</label><input class="form-input" value="8+ years"></div>
          </div>
          <div class="form-group">
            <label class="form-label">Upload your master CV</label>
            <div class="upload-area">
              <span class="material-icons-outlined" style="font-size:36px;color:var(--outline-strong)">cloud_upload</span>
              <p style="font-size:13px;color:var(--on-surface-secondary);margin-top:8px">PDF, DOCX up to 10MB. This serves as the primary data source for AI matching.</p>
            </div>
            <div style="display:flex;align-items:center;gap:10px;margin-top:10px;padding:10px;background:#F8FAFC;border-radius:var(--radius-md)">
              <span class="material-icons-outlined" style="color:var(--secondary)">description</span>
              <div><div style="font-size:13px;font-weight:600">Alex_Rivera_CV_2024.pdf</div><div style="font-size:11px;color:var(--on-surface-secondary)">Last updated 2 days ago</div></div>
            </div>
          </div>
          <button class="btn btn-primary" style="margin-top:8px">Save Profile</button>
        </div>

        <div class="card section-gap">
          <div class="card-title">AI Agent Persona</div>
          <div class="form-group">
            <label class="form-label">Match Sensitivity</label>
            <p style="font-size:12px;color:var(--on-surface-secondary);margin-bottom:10px">Adjust how strictly the AI matches your profile to job descriptions.</p>
            <input type="range" class="range-slider" min="0" max="100" value="70">
            <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--on-surface-secondary);margin-top:4px"><span>Relaxed</span><span>Strict</span></div>
          </div>
          <div style="margin-top:16px">
            <label class="form-label">Writing Style</label>
            <div class="persona-tags" style="margin-top:8px">
              <span class="persona-tag active">Professional</span>
              <span class="persona-tag">Bold</span>
              <span class="persona-tag">Concise</span>
              <span class="persona-tag">Academic</span>
            </div>
          </div>
          <div class="toggle-row" style="margin-top:16px">
            <div class="toggle-label"><h4>Auto-Draft Cover Letters</h4><p>Automatically generate a draft when you save a new job.</p></div>
            <div class="toggle active" onclick="this.classList.toggle('active')"></div>
          </div>
        </div>

        <div class="card">
          <div class="card-title">Account Security</div>
          <div class="form-group"><label class="form-label">Email Address</label><input class="form-input" value="alex.carter@email.com" type="email"></div>
          <div class="form-group"><label class="form-label">Password</label><input class="form-input" value="••••••••••" type="password"></div>
          <button class="btn btn-secondary">Update Security</button>
        </div>
      </div>

      <div>
        <div class="card section-gap">
          <div class="card-title">Alert Preferences</div>
          <div class="toggle-row"><div class="toggle-label"><h4>New Job Matches</h4><p>Get notified when new roles match your profile.</p></div><div class="toggle active" onclick="this.classList.toggle('active')"></div></div>
          <div class="toggle-row"><div class="toggle-label"><h4>Interview Reminders</h4><p>24-hour and 1-hour reminders before interviews.</p></div><div class="toggle active" onclick="this.classList.toggle('active')"></div></div>
          <div class="toggle-row"><div class="toggle-label"><h4>Application Updates</h4><p>Status changes on your applications.</p></div><div class="toggle active" onclick="this.classList.toggle('active')"></div></div>
          <div class="toggle-row"><div class="toggle-label"><h4>Weekly Summary</h4><p>Weekly digest of your campaign performance.</p></div><div class="toggle" onclick="this.classList.toggle('active')"></div></div>
          <div class="toggle-row"><div class="toggle-label"><h4>AI Tips & Insights</h4><p>Personalized coaching suggestions.</p></div><div class="toggle active" onclick="this.classList.toggle('active')"></div></div>
        </div>

        <div class="ai-card">
          <div class="ai-label"><span class="material-icons-outlined" style="font-size:16px">auto_awesome</span> AI Coach Tip</div>
          <p style="font-size:13px">Completing your 'Master Resume' increases match accuracy by 40%. Upload a version with all technical skills included.</p>
        </div>
      </div>
    </div>
  </div>`;
}
