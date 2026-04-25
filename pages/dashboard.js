function renderDashboard() {
  return `
  <div class="page-header">
    <h2>Campaign Overview</h2>
    <p>Your AI-optimized job search is performing at 94% efficiency.</p>
  </div>
  <div class="page-content">
    <div class="grid-3 section-gap">
      <div class="stat-card teal">
        <div class="stat-label">Applications Sent</div>
        <div class="stat-value">124</div>
        <div class="stat-change up"><span class="material-icons-outlined" style="font-size:14px">trending_up</span> +12 this week</div>
      </div>
      <div class="stat-card blue">
        <div class="stat-label">Interviews Scheduled</div>
        <div class="stat-value">8</div>
        <div class="stat-change up"><span class="material-icons-outlined" style="font-size:14px">trending_up</span> +3 this week</div>
      </div>
      <div class="stat-card violet">
        <div class="stat-label">Avg Success Probability</div>
        <div class="stat-value">76%</div>
        <div class="stat-change up"><span class="material-icons-outlined" style="font-size:14px">trending_up</span> +5% from last month</div>
      </div>
    </div>

    <div class="grid-sidebar section-gap">
      <div>
        <div class="card section-gap">
          <div class="card-title">Top Predicted Matches</div>
          <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 0;border-bottom:1px solid #F1F5F9">
            <div><div style="font-weight:600;font-size:15px">Senior UX Researcher</div><div style="font-size:13px;color:#64748B">StellarFlow Tech &bull; Remote</div></div>
            <div class="match-circle high">98%</div>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 0;border-bottom:1px solid #F1F5F9">
            <div><div style="font-weight:600;font-size:15px">Product Designer</div><div style="font-size:13px;color:#64748B">WealthCore AI &bull; New York</div></div>
            <div class="match-circle high">89%</div>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 0">
            <div><div style="font-weight:600;font-size:15px">Lead Interaction Designer</div><div style="font-size:13px;color:#64748B">Airbnb &bull; San Francisco</div></div>
            <div class="match-circle med">74%</div>
          </div>
        </div>

        <div class="card">
          <div class="card-title">Recent Activity</div>
          <div class="activity-item"><div class="activity-dot teal"></div><div><div class="activity-text">Application Submitted to Google</div><div class="activity-meta">2 hours ago &bull; Optimized for "Creativity" persona</div></div></div>
          <div class="activity-item"><div class="activity-dot blue"></div><div><div class="activity-text">Interview Scheduled with Airbnb</div><div class="activity-meta">5 hours ago &bull; Stage: Technical Round</div></div></div>
          <div class="activity-item"><div class="activity-dot violet"></div><div><div class="activity-text">Resume v4.2 Drafted</div><div class="activity-meta">Yesterday &bull; AI increased match score by +14%</div></div></div>
        </div>
      </div>

      <div>
        <div class="ai-card section-gap">
          <div class="ai-label"><span class="material-icons-outlined" style="font-size:16px">auto_awesome</span> AI Strategist</div>
          <p>"You have a 3-day gap since your last high-probability application. I've identified 4 new roles at Microsoft that match your 'Product Lead' experience."</p>
          <div style="margin-top:14px"><button class="btn btn-sm btn-primary">View Matches</button></div>
        </div>

        <div class="card section-gap">
          <div class="card-title">Upcoming Interviews</div>
          <div class="interview-card"><div class="interview-info"><h4>Technical Interview</h4><p>Netflix &bull; 2:00 PM EST</p></div><button class="btn btn-sm btn-secondary">Prepare</button></div>
          <div class="interview-card"><div class="interview-info"><h4>Culture Fit Round</h4><p>Stripe &bull; 11:30 AM EST</p></div><button class="btn btn-sm btn-secondary">Guide</button></div>
        </div>

        <div class="card">
          <div class="card-title">Match Trend</div>
          <div class="sparkline" id="sparkline"></div>
        </div>
      </div>
    </div>
  </div>`;
}
