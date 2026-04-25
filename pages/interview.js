function renderInterview() {
  return `
  <div class="page-header">
    <h2>Interview Prep Hub</h2>
    <p>Data-driven preparation for your upcoming sessions.</p>
  </div>
  <div class="page-content">
    <div class="grid-sidebar">
      <div>
        <div class="card section-gap">
          <div class="card-title"><span class="material-icons-outlined" style="font-size:16px;vertical-align:middle">event</span> Upcoming Interviews</div>
          <div class="interview-card"><div class="interview-info"><h4>Senior UX Designer</h4><p>Stellar Dynamics &bull; Round 3 &bull; Tomorrow, 10:00 AM</p></div><div><span class="pill violet">Round 3</span></div></div>
          <div class="interview-card"><div class="interview-info"><h4>Product Manager</h4><p>Fintech Global &bull; Initial Screen &bull; Thu, 2:30 PM</p></div><div><span class="pill blue">Screen</span></div></div>
          <div class="interview-card"><div class="interview-info"><h4>Staff Product Designer</h4><p>Stripe &bull; Technical Round &bull; Fri, 11:00 AM</p></div><div><span class="pill teal">Technical</span></div></div>
        </div>

        <div class="card section-gap">
          <div class="card-title"><span class="material-icons-outlined" style="font-size:16px;vertical-align:middle">corporate_fare</span> Company Insights: Stellar Dynamics</div>
          <div style="margin-bottom:16px">
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--on-surface-secondary);margin-bottom:8px">Recent News</div>
            <div style="font-size:13px;padding:8px 0;border-bottom:1px solid #F1F5F9;display:flex;gap:8px;align-items:flex-start"><span class="material-icons-outlined" style="font-size:14px;color:var(--tertiary);margin-top:2px">article</span> Announced $50M expansion into orbital logistics last week.</div>
            <div style="font-size:13px;padding:8px 0;display:flex;gap:8px;align-items:flex-start"><span class="material-icons-outlined" style="font-size:14px;color:var(--tertiary);margin-top:2px">article</span> CEO highlighted "User-Centric Safety" in annual sustainability report.</div>
          </div>
          <div>
            <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--on-surface-secondary);margin-bottom:8px">Culture Keywords</div>
            <div class="persona-tags">
              <span class="persona-tag active">User-Centric</span>
              <span class="persona-tag">Safety-First</span>
              <span class="persona-tag">Innovation</span>
              <span class="persona-tag">Scalability</span>
              <span class="persona-tag">Data-Driven</span>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-title"><span class="material-icons-outlined" style="font-size:16px;vertical-align:middle">quiz</span> Role-Specific Questions</div>
          <div style="background:#F8FAFC;border-radius:var(--radius-md);padding:16px;margin-bottom:14px">
            <div style="font-size:14px;font-weight:600;margin-bottom:8px">"How do you handle conflicting design feedback?"</div>
            <div style="font-size:11px;font-weight:700;color:var(--accent-violet);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:6px">AI Suggested Response</div>
            <ul style="font-size:13px;color:var(--on-surface-secondary);padding-left:16px;list-style:disc">
              <li>Reference the "Data-Driven" value</li>
              <li>Suggest A/B testing as the tie-breaker</li>
              <li>Highlight empathy for stakeholders</li>
            </ul>
          </div>
          <div style="background:#F8FAFC;border-radius:var(--radius-md);padding:16px">
            <div style="font-size:14px;font-weight:600;margin-bottom:8px">"Describe your complex systems experience."</div>
            <div style="font-size:11px;font-weight:700;color:var(--accent-violet);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:6px">AI Suggested Response</div>
            <ul style="font-size:13px;color:var(--on-surface-secondary);padding-left:16px;list-style:disc">
              <li>Mention your Stellar-X case study</li>
              <li>Focus on scalability & component libs</li>
            </ul>
          </div>
        </div>
      </div>

      <div>
        <div class="card section-gap">
          <div class="card-title"><span class="material-icons-outlined" style="font-size:16px;vertical-align:middle">checklist</span> Prep Checklist</div>
          <div class="check-item"><div class="check-box checked"><span class="material-icons-outlined">check</span></div><span style="font-size:13px">Review company values & mission</span></div>
          <div class="check-item"><div class="check-box checked"><span class="material-icons-outlined">check</span></div><span style="font-size:13px">Prepare STAR stories (3 minimum)</span></div>
          <div class="check-item"><div class="check-box"><span class="material-icons-outlined" style="opacity:0">check</span></div><span style="font-size:13px">Practice with AI voice coach</span></div>
          <div class="check-item"><div class="check-box"><span class="material-icons-outlined" style="opacity:0">check</span></div><span style="font-size:13px">Review technical case studies</span></div>
          <div class="check-item"><div class="check-box"><span class="material-icons-outlined" style="opacity:0">check</span></div><span style="font-size:13px">Prepare questions for interviewer</span></div>
          <p style="font-size:12px;color:var(--on-surface-secondary);margin-top:12px">Open the mobile app to practice your responses with our real-time AI voice coach.</p>
        </div>

        <div class="card section-gap" style="text-align:center">
          <div class="card-title">Confidence Score</div>
          <div style="width:100px;height:100px;border-radius:50%;border:5px solid var(--secondary);margin:12px auto;display:flex;flex-direction:column;align-items:center;justify-content:center">
            <div style="font-size:28px;font-weight:700">72%</div>
          </div>
          <div class="progress-track" style="margin-top:12px"><div class="progress-fill teal" style="width:72%"></div></div>
        </div>

        <div class="ai-card section-gap">
          <div class="ai-label"><span class="material-icons-outlined" style="font-size:16px">auto_awesome</span> Last Minute Tip</div>
          <p style="font-size:13px">Stellar Dynamics' Round 3 is notorious for "Behavioral Pressure Tests." Stay calm, take a breath before answering, and always link your answer back to efficiency.</p>
        </div>

        <div class="card">
          <div class="card-title">Resume Alignment History</div>
          <div class="sparkline" id="sparkline2"></div>
        </div>
      </div>
    </div>
  </div>`;
}
