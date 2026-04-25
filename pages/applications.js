function renderApplications() {
  return `
  <div class="page-header">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <div><h2>Application Pipeline</h2><p>Visualizing 12 active campaigns for your next role.</p></div>
      <button class="btn btn-primary"><span class="material-icons-outlined" style="font-size:18px">add</span> Add Application</button>
    </div>
  </div>
  <div class="page-content">
    <div class="kanban">
      <div class="kanban-col">
        <div class="kanban-col-header"><span class="kanban-col-title" style="color:#6366F1">Wishlist</span><span class="kanban-count">2</span></div>
        <div class="kanban-card"><h4>Senior UX Researcher</h4><div class="company">Google</div><div class="ai-hint"><span class="material-icons-outlined" style="font-size:12px;vertical-align:middle">auto_awesome</span> Optimize portfolio for "Inclusive Design" keywords found in JD.</div></div>
        <div class="kanban-card"><h4>Product Designer</h4><div class="company">Netflix</div><div class="ai-hint"><span class="material-icons-outlined" style="font-size:12px;vertical-align:middle">auto_awesome</span> Find internal referral through LinkedIn contacts in California.</div></div>
      </div>
      <div class="kanban-col">
        <div class="kanban-col-header"><span class="kanban-col-title" style="color:#3B82F6">Applied</span><span class="kanban-count">2</span></div>
        <div class="kanban-card"><h4>Lead Interaction Designer</h4><div class="company">Airbnb</div><div class="ai-hint"><span class="material-icons-outlined" style="font-size:12px;vertical-align:middle">auto_awesome</span> Response expected in 48h. Prepare case study summary.</div></div>
        <div class="kanban-card"><h4>Product Manager, Growth</h4><div class="company">Figma</div><div class="ai-hint"><span class="material-icons-outlined" style="font-size:12px;vertical-align:middle">auto_awesome</span> High competition. Send follow-up email to Sarah (Lead Recruiter).</div></div>
      </div>
      <div class="kanban-col">
        <div class="kanban-col-header"><span class="kanban-col-title" style="color:#0D9488">Interviewing</span><span class="kanban-count">2</span></div>
        <div class="kanban-card"><h4>Staff Product Designer</h4><div class="company">Stripe</div><div class="ai-hint"><span class="material-icons-outlined" style="font-size:12px;vertical-align:middle">auto_awesome</span> Stripe values "First Principles Thinking". Review API design logic.</div></div>
        <div class="kanban-card"><h4>Senior UX Designer</h4><div class="company">Duolingo</div><div class="ai-hint"><span class="material-icons-outlined" style="font-size:12px;vertical-align:middle">auto_awesome</span> Focus on gamification metrics during screening call.</div></div>
      </div>
      <div class="kanban-col">
        <div class="kanban-col-header"><span class="kanban-col-title" style="color:#059669">Offer</span><span class="kanban-count">1</span></div>
        <div class="kanban-card"><h4>Senior Designer, Logistics</h4><div class="company">Uber</div><div class="ai-hint"><span class="material-icons-outlined" style="font-size:12px;vertical-align:middle">auto_awesome</span> Compensation is 8% below market. Use Stripe interview as leverage.</div></div>
      </div>
      <div class="kanban-col">
        <div class="kanban-col-header"><span class="kanban-col-title" style="color:#DC2626">Rejected</span><span class="kanban-count">1</span></div>
        <div class="kanban-card"><h4>Product Strategist</h4><div class="company">Meta</div><div class="ai-hint"><span class="material-icons-outlined" style="font-size:12px;vertical-align:middle">auto_awesome</span> Resume score was 72%. Re-apply with v2.1 resume after 6 months.</div></div>
      </div>
    </div>

    <div class="grid-sidebar" style="margin-top:24px">
      <div class="card">
        <div class="card-title">Pipeline Analytics</div>
        <div class="grid-3" style="margin-bottom:20px">
          <div><div class="stat-label">Total Active</div><div style="font-size:24px;font-weight:700;margin-top:4px">12</div></div>
          <div><div class="stat-label">Interviews This Week</div><div style="font-size:24px;font-weight:700;margin-top:4px;color:var(--secondary)">4</div></div>
          <div><div class="stat-label">Resume Versions</div><div style="font-size:24px;font-weight:700;margin-top:4px;color:var(--accent-violet)">12</div></div>
        </div>
        <div class="card-title">Conversion Funnel</div>
        <div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px"><span>Wishlist → Applied</span><span>67%</span></div><div class="progress-track"><div class="progress-fill blue" style="width:67%"></div></div></div>
        <div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px"><span>Applied → Interview</span><span>45%</span></div><div class="progress-track"><div class="progress-fill teal" style="width:45%"></div></div></div>
        <div><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px"><span>Interview → Offer</span><span>25%</span></div><div class="progress-track"><div class="progress-fill violet" style="width:25%"></div></div></div>
      </div>
      <div class="ai-card">
        <div class="ai-label"><span class="material-icons-outlined" style="font-size:16px">auto_awesome</span> AI Career Mentor</div>
        <p style="font-size:13px;margin-bottom:12px"><strong>Forecast:</strong> Probability of securing an offer by November 15th based on current pipeline velocity.</p>
        <div style="font-size:36px;font-weight:700;color:#4C1D95;margin:8px 0">78%</div>
        <div class="card-title" style="margin-top:16px">Top Recommended Actions</div>
        <div style="display:flex;flex-direction:column;gap:8px">
          <div style="display:flex;align-items:center;gap:10px;font-size:13px"><span class="material-icons-outlined" style="font-size:16px;color:var(--secondary)">send</span> Follow up with Figma — Template ready in your drafts.</div>
          <div style="display:flex;align-items:center;gap:10px;font-size:13px"><span class="material-icons-outlined" style="font-size:16px;color:var(--tertiary)">menu_book</span> Review Stripe API Docs — 3 key talking points generated.</div>
          <div style="display:flex;align-items:center;gap:10px;font-size:13px"><span class="material-icons-outlined" style="font-size:16px;color:var(--accent-violet)">group</span> Networking Opportunity — Alumni from Netflix is active.</div>
        </div>
      </div>
    </div>
  </div>`;
}
