function renderPredictor() {
  return `
  <div class="page-header">
    <h2>Success Predictor</h2>
    <p>AI-powered analysis of your candidacy strength for each role.</p>
  </div>
  <div class="page-content">
    <div class="grid-sidebar section-gap">
      <div>
        <div class="card section-gap">
          <div class="card-title">Job Match Analysis</div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Role</th><th>Company</th><th>Match</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                <tr><td style="font-weight:600">Senior UX Researcher</td><td>StellarFlow Tech</td><td><span class="pill teal">98%</span></td><td><span class="pill blue">Applied</span></td><td><button class="btn btn-sm btn-ghost">Optimize</button></td></tr>
                <tr><td style="font-weight:600">Product Designer</td><td>WealthCore AI</td><td><span class="pill teal">89%</span></td><td><span class="pill teal">Interviewing</span></td><td><button class="btn btn-sm btn-ghost">Optimize</button></td></tr>
                <tr><td style="font-weight:600">Staff Product Designer</td><td>Stripe</td><td><span class="pill teal">85%</span></td><td><span class="pill teal">Interviewing</span></td><td><button class="btn btn-sm btn-ghost">Optimize</button></td></tr>
                <tr><td style="font-weight:600">Lead Interaction Designer</td><td>Airbnb</td><td><span class="pill amber">74%</span></td><td><span class="pill blue">Applied</span></td><td><button class="btn btn-sm btn-ghost">Optimize</button></td></tr>
                <tr><td style="font-weight:600">Product Strategist</td><td>Meta</td><td><span class="pill red">72%</span></td><td><span class="pill red">Rejected</span></td><td><button class="btn btn-sm btn-ghost">Re-analyze</button></td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Skill Gap Analysis</div>
          <div style="margin-bottom:16px"><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><span>UX Research</span><span style="font-weight:600;color:var(--secondary)">95%</span></div><div class="progress-track"><div class="progress-fill teal" style="width:95%"></div></div></div>
          <div style="margin-bottom:16px"><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><span>Product Strategy</span><span style="font-weight:600;color:var(--tertiary)">82%</span></div><div class="progress-track"><div class="progress-fill blue" style="width:82%"></div></div></div>
          <div style="margin-bottom:16px"><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><span>Data Analysis</span><span style="font-weight:600;color:var(--accent-violet)">70%</span></div><div class="progress-track"><div class="progress-fill violet" style="width:70%"></div></div></div>
          <div><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px"><span>API Design</span><span style="font-weight:600;color:#D97706">58%</span></div><div class="progress-track"><div class="progress-fill" style="width:58%;background:linear-gradient(90deg,#D97706,#FBBF24)"></div></div></div>
        </div>
      </div>
      <div>
        <div class="card section-gap" style="text-align:center">
          <div class="card-title">Overall Match Score</div>
          <div style="width:140px;height:140px;border-radius:50%;border:6px solid var(--secondary);margin:16px auto;display:flex;flex-direction:column;align-items:center;justify-content:center">
            <div style="font-size:36px;font-weight:700;color:var(--primary)">76%</div>
            <div style="font-size:11px;color:var(--on-surface-secondary);text-transform:uppercase;letter-spacing:0.05em">Strong</div>
          </div>
          <p style="font-size:13px;color:var(--on-surface-secondary)">Your profile is a <strong>Strong Candidate</strong>. With minor optimizations, you could reach 85%+.</p>
        </div>
        <div class="card section-gap">
          <div class="card-title">Projected Salary Estimate</div>
          <div style="font-size:24px;font-weight:700;color:var(--primary)">$145,000 - $168,000</div>
          <p style="font-size:12px;color:var(--on-surface-secondary);margin-top:4px">Based on your experience level and target roles</p>
        </div>
        <div class="ai-card section-gap">
          <div class="ai-label"><span class="material-icons-outlined" style="font-size:16px">auto_awesome</span> Gaps Found</div>
          <p style="font-size:13px">Consider highlighting parallel experiences if direct skills are missing.</p>
          <div style="margin-top:12px">
            <div class="check-item"><span class="material-icons-outlined" style="font-size:18px;color:var(--secondary)">check_circle</span><span style="font-size:13px">Add "Lead lifecycle management" to Section 2.</span></div>
            <div class="check-item"><span class="material-icons-outlined" style="font-size:18px;color:var(--secondary)">check_circle</span><span style="font-size:13px">Quantify your design impact in percentage.</span></div>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Resume Optimization</div>
          <p style="font-size:13px;color:var(--on-surface-secondary);margin-bottom:12px">The AI has prepared a tailored version of your resume for this specific role.</p>
          <button class="btn btn-primary" style="width:100%"><span class="material-icons-outlined" style="font-size:16px">download</span> Download Optimized Resume</button>
        </div>
      </div>
    </div>
  </div>`;
}
