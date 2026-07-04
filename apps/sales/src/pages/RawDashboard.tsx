// @ts-nocheck
import React, { useState } from 'react';

export default function RawDashboard() {
  const [activePage, setActivePage] = useState('overview');
  const [notifOpen, setNotifOpen] = useState(false);
  const [openModalId, setOpenModalId] = useState<string | null>(null);

  const handleSwitchPage = (page: string) => {
    setActivePage(page);
  };

  const closeNotif = () => setNotifOpen(false);

  return (
    <>
      

    <div className="demo-ribbon"><b>PRODUCT DEMO</b> — Smart Brands Operations Platform · Sales Dashboard · Cres Dynamics
        Ltd · <b>all data is illustrative</b></div>

    <div className="toast-container" id="toastContainer"></div>

    {/*  ═══════ NOTIFICATION PANEL ═══════  */}
    <div className="notif-panel" id="notifPanel">
        <div className="np-head">
            <h4>Notifications</h4><button className="btn btn-ghost btn-icon" onClick={() => { /* closeNotif() */ }}><svg width="12"
                    height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 6L6 18M6 6l12 12" />
                </svg></button>
        </div>
        <div>
            <div className="al-row">
                <div className="al-ic r">!</div>
                <div className="al-body">
                    <div className="al-t">Greenview Wholesalers still blocked — order ORD-2026-1937 pending</div>
                    <div className="al-s">Credit control · 12 min ago</div>
                </div>
            </div>
            <div className="al-row">
                <div className="al-ic g">✓</div>
                <div className="al-body">
                    <div className="al-t">QuickStop Nakuru CBD order ORD-2026-1936 dispatched</div>
                    <div className="al-s">Order tracking · 34 min ago</div>
                </div>
            </div>
            <div className="al-row">
                <div className="al-ic a">📦</div>
                <div className="al-body">
                    <div className="al-t">Coca-Cola 500ml critically low — may affect pending orders</div>
                    <div className="al-s">Product catalog · 51 min ago</div>
                </div>
            </div>
            <div className="al-row">
                <div className="al-ic p">✅</div>
                <div className="al-body">
                    <div className="al-t">Naivas credit increase — CFO recommended, awaiting Director</div>
                    <div className="al-s">Credit requests · 1 hr ago</div>
                </div>
            </div>
            <div className="al-row">
                <div className="al-ic o">🎯</div>
                <div className="al-body">
                    <div className="al-t">You're 87% to monthly target — KES 710K to go</div>
                    <div className="al-s">Performance · today</div>
                </div>
            </div>
        </div>
    </div>

    {/*  ═══════════════════════════════════════════════
     SIDE PANELS
═══════════════════════════════════════════════  */}

    {/*  Panel: New Order  */}
    <div className="modal-overlay" id="panel-new-order">
        <div className="modal wide">
            <div className="modal-head">
                <h3>New order</h3><button className="modal-close" onClick={() => { /* closeModal('panel-new-order') */ }}><svg width="12"
                        height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg></button>
            </div>
            <div className="modal-body">
                <div className="stepper">
                    <div className="step done">
                        <div className="sc">✓</div>
                        <div className="sl">Customer</div>
                    </div>
                    <div className="sline"></div>
                    <div className="step active">
                        <div className="sc">2</div>
                        <div className="sl">Add products</div>
                    </div>
                    <div className="sline"></div>
                    <div className="step">
                        <div className="sc">3</div>
                        <div className="sl">Review & credit check</div>
                    </div>
                </div>
                <div className="form-row"><label>Customer</label><select>
                        <option>Naivas Westgate — KES 580K credit available</option>
                        <option>QuickStop Nakuru CBD — KES 345K credit available</option>
                        <option>Eldoret Retail Hub — KES 302K credit available</option>
                        <option>Greenview Wholesalers — ⚠ blocked, over limit</option>
                    </select></div>
                <div className="sdiv">Add products</div>
                <div className="grid g4" style={{ marginBottom: '14px' }}>
                    <div className="prod-card" onClick={() => { /* showToast('Coca-Cola 500ml ×24pk added to cart.','green') */ }}>
                        <div className="prod-thumb">🥤</div>
                        <div className="prod-name">Coca-Cola 500ml ×24pk</div>
                        <div className="prod-price">KES 1,800 · <span style={{ color: 'var(--red-dark)' }}>142 in stock</span>
                        </div>
                    </div>
                    <div className="prod-card" onClick={() => { /* showToast('Brookside Milk 500ml added to cart.','green') */ }}>
                        <div className="prod-thumb">🥛</div>
                        <div className="prod-name">Brookside Milk 500ml</div>
                        <div className="prod-price">KES 550 · 890 in stock</div>
                    </div>
                    <div className="prod-card" onClick={() => { /* showToast('Bidco Cooking Oil 2L added to cart.','green') */ }}>
                        <div className="prod-thumb">🛢️</div>
                        <div className="prod-name">Bidco Cooking Oil 2L</div>
                        <div className="prod-price">KES 420 · <span style={{ color: 'var(--amber-dark)' }}>310 in stock</span>
                        </div>
                    </div>
                    <div className="prod-card" onClick={() => { /* showToast('Tropikal Juice 1L added to cart.','green') */ }}>
                        <div className="prod-thumb">🧃</div>
                        <div className="prod-name">Tropikal Juice 1L</div>
                        <div className="prod-price">KES 835 · 600 in stock</div>
                    </div>
                </div>
                <div className="sdiv">Cart (4 items)</div>
                <div className="cart-row"><span style={{ flex: '1' }}>Coca-Cola 500ml ×24pk</span><input type="number" value="120"
                        style={{ width: '60px', padding: '5px', border: '1px solid var(--line)', borderRadius: '6px', fontSize: '12px' }} /><span
                        className="tm" style={{ width: '100px', textAlign: 'right' }}>KES 216,000</span></div>
                <div className="cart-row"><span style={{ flex: '1' }}>Brookside Milk 500ml</span><input type="number" value="240"
                        style={{ width: '60px', padding: '5px', border: '1px solid var(--line)', borderRadius: '6px', fontSize: '12px' }} /><span
                        className="tm" style={{ width: '100px', textAlign: 'right' }}>KES 132,000</span></div>
                <div className="cart-row"><span style={{ flex: '1' }}>Bidco Cooking Oil 2L</span><input type="number" value="60"
                        style={{ width: '60px', padding: '5px', border: '1px solid var(--line)', borderRadius: '6px', fontSize: '12px' }} /><span
                        className="tm" style={{ width: '100px', textAlign: 'right' }}>KES 25,200</span></div>
                <div className="cart-row"><span style={{ flex: '1' }}>Tropikal Juice 1L</span><input type="number" value="300"
                        style={{ width: '60px', padding: '5px', border: '1px solid var(--line)', borderRadius: '6px', fontSize: '12px' }} /><span
                        className="tm" style={{ width: '100px', textAlign: 'right' }}>KES 250,800</span></div>
                <div
                    style={{ background: 'var(--brand-soft)', borderRadius: 'var(--r)', padding: '12px 14px', marginTop: '12px', fontSize: '12.5px', color: 'var(--brand-deep)', display: 'flex', justifyContent: 'space-between' }}>
                    <span>Subtotal: <b>KES 624,000</b></span><span>VAT (16%): <b>KES 99,840</b></span><span>Total:
                        <b>KES 723,840</b></span>
                </div>
                <div
                    style={{ background: 'var(--green-soft)', borderRadius: 'var(--r)', padding: '10px 14px', marginTop: '10px', fontSize: '12px', color: 'var(--green-dark)' }}>
                    ✓ Within credit limit — Naivas Westgate has KES 580,000 available before this order, order total
                    fits.</div>
            </div>
            <div className="modal-footer">
                <button className="btn btn-ghost" onClick={() => { /* closeModal('panel-new-order') */ }}>Save as draft</button>
                <button className="btn btn-primary"
                    onClick={() => { /* closeModal('panel-new-order');showToast('Order ORD-2026-1941 submitted. Credit check passed. Awaiting warehouse dispatch.','green') */ }}>Submit
                    order ✓</button>
            </div>
        </div>
    </div>

    {/*  Panel: Order Detail  */}
    <div className="modal-overlay" id="panel-order-detail">
        <div className="modal wide">
            <div className="modal-head">
                <h3>Order ORD-2026-1934</h3><button className="modal-close" onClick={() => { /* closeModal('panel-order-detail') */ }}><svg
                        width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg></button>
            </div>
            <div className="modal-body">
                <div className="grid g-6-6">
                    <div>
                        <div className="info-row"><span className="ik">Customer</span><span className="iv">Naivas Westgate</span>
                        </div>
                        <div className="info-row"><span className="ik">Order date</span><span className="iv">30 Jun 2026,
                                07:42</span></div>
                        <div className="info-row"><span className="ik">Status</span><span className="iv"><span
                                    className="pill blue">Dispatch ready</span></span></div>
                    </div>
                    <div>
                        <div className="info-row"><span className="ik">Credit check</span><span className="iv"><span
                                    className="pill green">Approved</span></span></div>
                        <div className="info-row"><span className="ik">Order total</span><span className="iv tm">KES 723,840</span>
                        </div>
                        <div className="info-row"><span className="ik">Commission (2.5%)</span><span className="iv tm"
                                style={{ color: 'var(--brand)' }}>KES 18,096</span></div>
                    </div>
                </div>
                <div className="sdiv">Line items</div>
                <div className="tw">
                    <table>
                        <thead>
                            <tr>
                                <th>SKU</th>
                                <th>Product</th>
                                <th>Qty</th>
                                <th>Unit price</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="tm">CC-500ML</td>
                                <td className="ts">Coca-Cola 500ml ×24pk</td>
                                <td>120</td>
                                <td className="tm">KES 1,800</td>
                                <td className="tm">KES 216,000</td>
                            </tr>
                            <tr>
                                <td className="tm">BM-500ML</td>
                                <td className="ts">Brookside Milk 500ml</td>
                                <td>240</td>
                                <td className="tm">KES 550</td>
                                <td className="tm">KES 132,000</td>
                            </tr>
                            <tr>
                                <td className="tm">BO-2L</td>
                                <td className="ts">Bidco Cooking Oil 2L</td>
                                <td>60</td>
                                <td className="tm">KES 420</td>
                                <td className="tm">KES 25,200</td>
                            </tr>
                            <tr>
                                <td className="tm">TJ-1L</td>
                                <td className="ts">Tropikal Juice 1L</td>
                                <td>300</td>
                                <td className="tm">KES 835</td>
                                <td className="tm">KES 250,800</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="sdiv">Timeline</div>
                <div style={{ fontSize: '12.5px', lineHeight: '2', color: 'var(--ink-soft)' }}>
                    <b style={{ color: 'var(--ink)' }}>07:42</b> — Order created by you &nbsp;·&nbsp; <b
                        style={{ color: 'var(--ink)' }}>07:44</b> — Credit check passed (KES 1.42M / 2.0M) &nbsp;·&nbsp; <b
                        style={{ color: 'var(--ink)' }}>07:45</b> — Dispatch note DN-1934 generated &nbsp;·&nbsp; <b
                        style={{ color: 'var(--brand)' }}>Awaiting warehouse pick & pack</b>
                </div>
            </div>
            <div className="modal-footer">
                <button className="btn btn-ghost" onClick={() => { /* closeModal('panel-order-detail') */ }}>Close</button>
                <button className="btn btn-danger"
                    onClick={() => { /* closeModal('panel-order-detail');openModal('panel-cancel-order') */ }}>Cancel order</button>
                <button className="btn btn-primary"
                    onClick={() => { /* closeModal('panel-order-detail');showToast('Customer notified: order confirmed, dispatch in progress.','green') */ }}>Notify
                    customer</button>
            </div>
        </div>
    </div>

    {/*  Panel: Cancel order  */}
    <div className="modal-overlay" id="panel-cancel-order">
        <div className="modal">
            <div className="modal-head">
                <h3>Cancel order ORD-2026-1934</h3><button className="modal-close"
                    onClick={() => { /* closeModal('panel-cancel-order') */ }}><svg width="12" height="12" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg></button>
            </div>
            <div className="modal-body">
                <div
                    style={{ background: 'var(--amber-soft)', borderRadius: 'var(--r)', padding: '12px 14px', marginBottom: '14px', fontSize: '12.5px', color: 'var(--amber-dark)' }}>
                    This order has not yet been picked by the warehouse — cancellation is safe with no dispatch reversal
                    needed.</div>
                <div className="form-row"><label>Reason for cancellation</label><select>
                        <option>Customer requested cancellation</option>
                        <option>Pricing error — will re-raise</option>
                        <option>Duplicate order entry</option>
                        <option>Stock no longer available</option>
                        <option>Other</option>
                    </select></div>
                <div className="form-row"><label>Notes</label><textarea placeholder="Add context…"></textarea></div>
            </div>
            <div className="modal-footer">
                <button className="btn btn-ghost" onClick={() => { /* closeModal('panel-cancel-order') */ }}>Back</button>
                <button className="btn btn-danger"
                    onClick={() => { /* closeModal('panel-cancel-order');showToast('Order ORD-2026-1934 cancelled. Customer notified.','red') */ }}>Confirm
                    cancellation</button>
            </div>
        </div>
    </div>

    {/*  Panel: Customer Profile  */}
    <div className="modal-overlay" id="panel-customer-profile">
        <div className="modal wide">
            <div className="modal-head">
                <h3>Naivas Westgate</h3><button className="modal-close" onClick={() => { /* closeModal('panel-customer-profile') */ }}><svg
                        width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg></button>
            </div>
            <div className="modal-body">
                <div className="grid g-6-6">
                    <div>
                        <div className="info-row"><span className="ik">Region</span><span className="iv">Nairobi — Westlands</span>
                        </div>
                        <div className="info-row"><span className="ik">Contact</span><span className="iv">Grace Muthoni, Procurement
                                Mgr</span></div>
                        <div className="info-row"><span className="ik">Phone</span><span className="iv tm">+254 722 XXX 441</span>
                        </div>
                        <div className="info-row"><span className="ik">Payment terms</span><span className="iv">Net 30</span></div>
                    </div>
                    <div>
                        <div className="info-row"><span className="ik">Credit limit</span><span className="iv tm">KES
                                2,000,000</span></div>
                        <div className="info-row"><span className="ik">Outstanding</span><span className="iv tm">KES 1,420,000
                                (71%)</span></div>
                        <div className="info-row"><span className="ik">DSO</span><span className="iv"
                                style={{ color: 'var(--green-dark)', fontWeight: '700' }}>28 days (excellent)</span></div>
                        <div className="info-row"><span className="ik">Account status</span><span className="iv"><span
                                    className="pill green">Active — good standing</span></span></div>
                    </div>
                </div>
                <div className="sdiv">Revenue this year</div>
                <div className="cb"><canvas id="chCustomerHistory" height="160"></canvas></div>
                <div className="sdiv">Recent orders</div>
                <div className="tw">
                    <table>
                        <thead>
                            <tr>
                                <th>Order #</th>
                                <th>Date</th>
                                <th>Total</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="tm">ORD-2026-1934</td>
                                <td>Jun 30</td>
                                <td className="tm">KES 723,840</td>
                                <td><span className="pill blue">Dispatch ready</span></td>
                            </tr>
                            <tr>
                                <td className="tm">ORD-2026-1902</td>
                                <td>Jun 24</td>
                                <td className="tm">KES 612,100</td>
                                <td><span className="pill teal">Delivered</span></td>
                            </tr>
                            <tr>
                                <td className="tm">ORD-2026-1877</td>
                                <td>Jun 18</td>
                                <td className="tm">KES 588,900</td>
                                <td><span className="pill teal">Delivered</span></td>
                            </tr>
                            <tr>
                                <td className="tm">ORD-2026-1834</td>
                                <td>Jun 10</td>
                                <td className="tm">KES 501,200</td>
                                <td><span className="pill teal">Delivered</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="sdiv">Notes</div>
                <p
                    style={{ fontSize: '12.5px', color: 'var(--ink-soft)', lineHeight: '1.6', padding: '10px', background: 'var(--surface-2)', borderRadius: '8px' }}>
                    Reliable payer, always pays within 30 days. Grace prefers deliveries before 10am. Interested in
                    expanding Tropikal Juice range — flagged as upsell opportunity.</p>
            </div>
            <div className="modal-footer">
                <button className="btn btn-ghost" onClick={() => { /* closeModal('panel-customer-profile') */ }}>Close</button>
                <button className="btn btn-blue"
                    onClick={() => { /* closeModal('panel-customer-profile');openModal('panel-log-visit') */ }}>Log a visit</button>
                <button className="btn btn-primary"
                    onClick={() => { /* closeModal('panel-customer-profile');openModal('panel-new-order') */ }}>+ New order</button>
            </div>
        </div>
    </div>

    {/*  Panel: Credit Request  */}
    <div className="modal-overlay" id="panel-credit-request">
        <div className="modal">
            <div className="modal-head">
                <h3>Request credit limit increase</h3><button className="modal-close"
                    onClick={() => { /* closeModal('panel-credit-request') */ }}><svg width="12" height="12" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg></button>
            </div>
            <div className="modal-body">
                <div className="form-row"><label>Customer</label><select>
                        <option>Naivas Westgate</option>
                        <option>QuickStop Nakuru CBD</option>
                        <option>Eldoret Retail Hub</option>
                    </select></div>
                <div className="info-row"><span className="ik">Current limit</span><span className="iv tm">KES 2,000,000</span>
                </div>
                <div className="info-row"><span className="ik">Current outstanding</span><span className="iv tm">KES 1,420,000
                        (71%)</span></div>
                <div className="info-row"><span className="ik">DSO — this customer</span><span className="iv">28 days (company avg:
                        38)</span></div>
                <div className="form-row" style={{ marginTop: '12px' }}><label>Requested new limit (KES)</label><input
                        type="text" value="3,500,000" /></div>
                <div className="form-row"><label>Justification</label><textarea
                        placeholder="Explain why this increase should be approved…">Customer purchase volume trending +21% MoM. Current limit constrains order sizes, causing split orders. Excellent payment history (28-day DSO).</textarea>
                </div>
            </div>
            <div className="modal-footer">
                <button className="btn btn-ghost" onClick={() => { /* closeModal('panel-credit-request') */ }}>Cancel</button>
                <button className="btn btn-primary"
                    onClick={() => { /* closeModal('panel-credit-request');showToast('Credit increase request submitted to Fred Kamotho (CFO) for review.','blue') */ }}>Submit
                    request →</button>
            </div>
        </div>
    </div>

    {/*  Panel: Log Visit  */}
    <div className="modal-overlay" id="panel-log-visit">
        <div className="modal">
            <div className="modal-head">
                <h3>Log customer visit</h3><button className="modal-close" onClick={() => { /* closeModal('panel-log-visit') */ }}><svg
                        width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg></button>
            </div>
            <div className="modal-body">
                <div className="form-row"><label>Customer</label><select>
                        <option>Naivas Westgate</option>
                        <option>QuickStop Nakuru CBD</option>
                        <option>Eldoret Retail Hub</option>
                        <option>Greenview Wholesalers</option>
                    </select></div>
                <div className="form-grid">
                    <div className="form-row"><label>Visit date</label><input type="date" value="2026-06-30" /></div>
                    <div className="form-row"><label>Purpose</label><select>
                            <option>Relationship check-in</option>
                            <option>New product pitch</option>
                            <option>Payment follow-up</option>
                            <option>Credit discussion</option>
                            <option>Complaint resolution</option>
                        </select></div>
                </div>
                <div className="form-row"><label>Outcome</label><textarea
                        placeholder="What happened, next steps…"></textarea></div>
                <div className="form-row"><label>Follow-up required</label><select>
                        <option>No follow-up needed</option>
                        <option>Follow up in 1 week</option>
                        <option>Follow up in 2 weeks</option>
                        <option>Escalate to manager</option>
                    </select></div>
            </div>
            <div className="modal-footer">
                <button className="btn btn-ghost" onClick={() => { /* closeModal('panel-log-visit') */ }}>Cancel</button>
                <button className="btn btn-primary"
                    onClick={() => { /* closeModal('panel-log-visit');showToast('Visit logged for Naivas Westgate. Added to your activity history.','green') */ }}>Save
                    visit ✓</button>
            </div>
        </div>
    </div>

    {/*  Panel: Product detail  */}
    <div className="modal-overlay" id="panel-product-detail">
        <div className="modal">
            <div className="modal-head">
                <h3>Coca-Cola 500ml ×24pk</h3><button className="modal-close"
                    onClick={() => { /* closeModal('panel-product-detail') */ }}><svg width="12" height="12" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg></button>
            </div>
            <div className="modal-body">
                <div className="prod-thumb" style={{ height: '120px', fontSize: '44px', marginBottom: '14px' }}>🥤</div>
                <div className="info-row"><span className="ik">SKU</span><span className="iv tm">CC-500ML</span></div>
                <div className="info-row"><span className="ik">Unit price</span><span className="iv tm">KES 1,800 / pack of
                        24</span></div>
                <div className="info-row"><span className="ik">Stock available</span><span className="iv"
                        style={{ color: 'var(--red-dark)', fontWeight: '700' }}>142 units — critical</span></div>
                <div className="info-row"><span className="ik">Category</span><span className="iv">Beverages</span></div>
                <div className="info-row"><span className="ik">VAT rate</span><span className="iv">16% standard</span></div>
                <div
                    style={{ background: 'var(--red-soft)', borderRadius: 'var(--r)', padding: '10px 14px', marginTop: '12px', fontSize: '12px', color: 'var(--red-dark)' }}>
                    ⚠ Low stock — orders above 100 units may face partial fulfillment or delay. Restock expected in 2
                    days.</div>
                <div className="form-row" style={{ marginTop: '14px' }}><label>Quantity</label><input type="number" value="24" />
                </div>
            </div>
            <div className="modal-footer">
                <button className="btn btn-ghost" onClick={() => { /* closeModal('panel-product-detail') */ }}>Close</button>
                <button className="btn btn-primary"
                    onClick={() => { /* closeModal('panel-product-detail');showToast('Added to current order draft.','green') */ }}>Add
                    to order</button>
            </div>
        </div>
    </div>

    {/*  Panel: Export  */}
    <div className="modal-overlay" id="panel-export">
        <div className="modal">
            <div className="modal-head">
                <h3>Export report</h3><button className="modal-close" onClick={() => { /* closeModal('panel-export') */ }}><svg width="12"
                        height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg></button>
            </div>
            <div className="modal-body">
                <div className="form-row"><label>Report</label><select>
                        <option>My orders (Excel)</option>
                        <option>My customer list (Excel)</option>
                        <option>Commission statement (PDF)</option>
                        <option>Visit log (PDF)</option>
                        <option>Target vs achievement (PDF)</option>
                    </select></div>
                <div className="form-row"><label>Period</label><select>
                        <option>June 2026</option>
                        <option>Last 30 days</option>
                        <option>Q2 2026</option>
                        <option>Year to date</option>
                    </select></div>
                <div className="form-row"><label>Email to</label><input type="email" value="brian.otieno@smartbrands.co.ke" />
                </div>
            </div>
            <div className="modal-footer">
                <button className="btn btn-ghost" onClick={() => { /* closeModal('panel-export') */ }}>Cancel</button>
                <button className="btn btn-primary"
                    onClick={() => { /* closeModal('panel-export');showToast('Report generating. Will email in 2 minutes.','green') */ }}>Generate
                    & email ↓</button>
            </div>
        </div>
    </div>

    {/*  Panel: Schedule visit/report  */}
    <div className="modal-overlay" id="panel-schedule">
        <div className="modal">
            <div className="modal-head">
                <h3>Schedule recurring visit</h3><button className="modal-close" onClick={() => { /* closeModal('panel-schedule') */ }}><svg
                        width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg></button>
            </div>
            <div className="modal-body">
                <div className="form-row"><label>Customer</label><select>
                        <option>Naivas Westgate</option>
                        <option>QuickStop Nakuru CBD</option>
                        <option>Eldoret Retail Hub</option>
                    </select></div>
                <div className="form-row"><label>Frequency</label><select>
                        <option>Weekly</option>
                        <option>Bi-weekly</option>
                        <option>Monthly</option>
                    </select></div>
                <div className="form-row"><label>Preferred day</label><select>
                        <option>Monday</option>
                        <option>Tuesday</option>
                        <option>Wednesday</option>
                        <option>Thursday</option>
                        <option>Friday</option>
                    </select></div>
                <div className="form-row"><label>Reminder</label><select>
                        <option>1 day before</option>
                        <option>Morning of visit</option>
                        <option>None</option>
                    </select></div>
            </div>
            <div className="modal-footer">
                <button className="btn btn-ghost" onClick={() => { /* closeModal('panel-schedule') */ }}>Cancel</button>
                <button className="btn btn-primary"
                    onClick={() => { /* closeModal('panel-schedule');showToast('Recurring visit scheduled. Calendar updated.','green') */ }}>Schedule
                    ✓</button>
            </div>
        </div>
    </div>

    {/*  Panel: Intelligence detail (generic)  */}
    <div className="modal-overlay" id="panel-intel">
        <div className="modal">
            <div className="modal-head">
                <h3 id="intelModalTitle">Insight detail</h3><button className="modal-close"
                    onClick={() => { /* closeModal('panel-intel') */ }}><svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2.5">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg></button>
            </div>
            <div className="modal-body" id="intelModalBody"></div>
            <div className="modal-footer">
                <button className="btn btn-ghost" onClick={() => { /* closeModal('panel-intel') */ }}>Dismiss</button>
                <button className="btn btn-primary" id="intelModalAction"
                    onClick={() => { /* closeModal('panel-intel');showToast('Action taken and logged.','green') */ }}>Take
                    action</button>
            </div>
        </div>
    </div>

    {/*  Panel: Commission detail  */}
    <div className="modal-overlay" id="panel-commission">
        <div className="modal">
            <div className="modal-head">
                <h3>Commission breakdown — June 2026</h3><button className="modal-close"
                    onClick={() => { /* closeModal('panel-commission') */ }}><svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2.5">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg></button>
            </div>
            <div className="modal-body">
                <div className="info-row"><span className="ik">Base rate</span><span className="iv">2.5% of delivered revenue</span>
                </div>
                <div className="info-row"><span className="ik">Delivered revenue — MTD</span><span className="iv tm">KES
                        4,790,000</span></div>
                <div className="info-row"><span className="ik">Base commission</span><span className="iv tm">KES 119,750</span>
                </div>
                <div className="info-row"><span className="ik">Target bonus (≥100%)</span><span className="iv tm">Not yet reached —
                        87%</span></div>
                <div className="info-row"><span className="ik">Total earned — MTD</span><span className="iv tm"
                        style={{ color: 'var(--brand)', fontSize: '14px', fontWeight: '700' }}>KES 119,750</span></div>
                <div className="sdiv">By customer</div>
                <div className="tw">
                    <table>
                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Delivered revenue</th>
                                <th>Commission</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="ts">Naivas Westgate</td>
                                <td className="tm">KES 2,910,000</td>
                                <td className="tm">KES 72,750</td>
                            </tr>
                            <tr>
                                <td className="ts">QuickStop Nakuru CBD</td>
                                <td className="tm">KES 1,880,000</td>
                                <td className="tm">KES 47,000</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div className="modal-footer">
                <button className="btn btn-ghost" onClick={() => { /* closeModal('panel-commission') */ }}>Close</button>
                <button className="btn btn-primary"
                    onClick={() => { /* closeModal('panel-commission');showToast('Commission statement downloaded.','green') */ }}>Download
                    statement</button>
            </div>
        </div>
    </div>

    {/*  ═══════════════════════════════════════════════
     MAIN APP
═══════════════════════════════════════════════  */}
    <div className="app">

        <aside className="sb">
            <div className="sb-top">
                <div className="sb-logo">
                    <div className="box">SB</div>
                    <div>
                        <div className="brand-name">Smart Brands</div>
                        <div className="role-tag">Sales Portal</div>
                    </div>
                </div>
                <div className="sb-user">
                    <div className="av">BO</div>
                    <div className="meta">
                        <div className="nm">Brian Otieno</div>
                        <div className="rl">Senior Sales Executive</div>
                    </div>
                    <div className="status"></div>
                </div>
            </div>

            <div className="sb-section">Main</div>
            <nav className="sb-nav">
                <button className="sb-item active" onClick={() => { /* nav('overview',this) */ }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <rect x="3" y="3" width="7" height="7" rx="1" />
                        <rect x="14" y="3" width="7" height="7" rx="1" />
                        <rect x="3" y="14" width="7" height="7" rx="1" />
                        <rect x="14" y="14" width="7" height="7" rx="1" />
                    </svg>
                    Overview
                </button>
                <button className="sb-item" onClick={() => { /* nav('intelligence',this) */ }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <circle cx="12" cy="12" r="3" />
                        <path
                            d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
                    </svg>
                    Intelligence
                    <span className="sb-dot amber"></span>
                </button>
            </nav>

            <div className="sb-section">Selling</div>
            <nav className="sb-nav">
                <button className="sb-item" onClick={() => { /* nav('orders',this) */ }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M3 3h18v14H3zM3 21h18" />
                    </svg>
                    My Orders
                    <span className="sb-badge">9</span>
                </button>
                <button className="sb-item" onClick={() => { /* nav('customers',this) */ }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path
                            d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                    </svg>
                    Customers
                    <span className="sb-badge">8</span>
                </button>
                <button className="sb-item" onClick={() => { /* nav('catalog',this) */ }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8" />
                    </svg>
                    Product Catalog
                </button>
                <button className="sb-item" onClick={() => { /* nav('dispatch',this) */ }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path
                            d="M3 16V6a1 1 0 011-1h9v11M14 9h4l3 3v4h-2M3 16a2 2 0 104 0 2 2 0 00-4 0zM14 16a2 2 0 104 0 2 2 0 00-4 0z" />
                    </svg>
                    Dispatch Tracking
                    <span className="sb-dot green"></span>
                </button>
            </nav>

            <div className="sb-section">Growth</div>
            <nav className="sb-nav">
                <button className="sb-item" onClick={() => { /* nav('credit',this) */ }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <rect x="1" y="4" width="22" height="16" rx="2" />
                        <path d="M1 10h22M6 15h4" />
                    </svg>
                    Credit Requests
                    <span className="sb-badge">1</span>
                </button>
                <button className="sb-item" onClick={() => { /* nav('performance',this) */ }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M3 3v18h18M18 9l-5 5-4-4-4 4" />
                    </svg>
                    Performance
                </button>
                <button className="sb-item" onClick={() => { /* nav('visits',this) */ }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                    Visits & Calendar
                </button>
            </nav>

            <div className="sb-section">Configuration</div>
            <nav className="sb-nav">
                <button className="sb-item" onClick={() => { /* nav('reports',this) */ }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
                    </svg>
                    Reports
                </button>
                <button className="sb-item" onClick={() => { /* nav('settings',this) */ }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <circle cx="12" cy="12" r="3" />
                        <path
                            d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
                    </svg>
                    Settings
                </button>
            </nav>

            <div className="sb-footer">
                <div className="sync"><span className="pulse"></span> Live sync · last updated <b id="sbTime">09:14</b></div>
                <div className="version">Smart Brands OS v2.1 · Cres Dynamics</div>
            </div>
        </aside>

        <div className="main">

            <header className="topbar">
                <div className="tb-left">
                    <div className="tb-breadcrumb"><span>Smart Brands</span><span className="sep">/</span><span className="current"
                            id="breadcrumb">Overview</span></div>
                    <div className="tb-page-title" id="pageTitle">Sales Overview</div>
                </div>
                <div className="tb-right">
                    <div className="tb-search"><svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="7" />
                            <path d="M21 21l-4.3-4.3" />
                        </svg><input placeholder="Search customers, orders, products…" /></div>
                    <div className="tb-date-chip" id="tbDate">Tue, 30 Jun 2026 · 09:14</div>
                    <button className="tb-action" onClick={() => { /* toggleNotif() */ }}><svg width="15" height="15" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                            <path d="M13.7 21a2 2 0 01-3.4 0" />
                        </svg><span className="tb-notif-dot"></span></button>
                    <div className="tb-user-chip">
                        <div className="av">BO</div>
                        <div className="nm">Brian Otieno</div>
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            strokeWidth="2.5">
                            <path d="M6 9l6 6 6-6" />
                        </svg>
                    </div>
                </div>
            </header>

            <main className="content">

                {/*  ════════════════════════════════════════════
     PAGE 1 — OVERVIEW
════════════════════════════════════════════  */}
                <section className="page active" id="page-overview">
                    <div className="page-header">
                        <div className="ph-left">
                            <h2>Good morning, Brian — here's your pipeline</h2>
                            <p>Tuesday 30 June 2026 · 09:14 EAT · 9 active orders across 8 customers</p>
                        </div>
                        <div className="ph-actions">
                            <button className="btn btn-ghost" onClick={() => { /* openModal('panel-log-visit') */ }}>📍 Log visit</button>
                            <button className="btn btn-primary" onClick={() => { /* openModal('panel-new-order') */ }}>+ New order</button>
                        </div>
                    </div>

                    <div className="section-tag">Quick actions</div>
                    <div className="qa-grid">
                        <div className="qa-item" onClick={() => { /* openModal('panel-new-order') */ }}>
                            <div className="qi-icon">🛒</div>
                            <div className="qi-label">New order</div>
                            <div className="qi-sub">Build & submit</div>
                        </div>
                        <div className="qa-item" onClick={() => { /* nav('customers',document.querySelector('[onclick*=customers]')) */ }}>
                            <div className="qi-icon">🏬</div>
                            <div className="qi-label">My customers</div>
                            <div className="qi-sub">8 accounts</div>
                        </div>
                        <div className="qa-item" onClick={() => { /* openModal('panel-credit-request') */ }}>
                            <div className="qi-icon">✅</div>
                            <div className="qi-label">Request credit</div>
                            <div className="qi-sub">Limit increase</div>
                        </div>
                        <div className="qa-item" onClick={() => { /* openModal('panel-log-visit') */ }}>
                            <div className="qi-icon">📍</div>
                            <div className="qi-label">Log a visit</div>
                            <div className="qi-sub">Record outcome</div>
                        </div>
                        <div className="qa-item" onClick={() => { /* nav('dispatch',document.querySelector('[onclick*=dispatch]')) */ }}>
                            <div className="qi-icon">🚚</div>
                            <div className="qi-label">Track dispatch</div>
                            <div className="qi-sub">3 in transit</div>
                        </div>
                        <div className="qa-item" onClick={() => { /* openModal('panel-commission') */ }}>
                            <div className="qi-icon">💰</div>
                            <div className="qi-label">My commission</div>
                            <div className="qi-sub">KES 119,750 MTD</div>
                        </div>
                        <div className="qa-item"
                            onClick={() => { /* nav('performance',document.querySelector('[onclick*=performance]')) */ }}>
                            <div className="qi-icon">🎯</div>
                            <div className="qi-label">My target</div>
                            <div className="qi-sub">87% achieved</div>
                        </div>
                        <div className="qa-item" onClick={() => { /* openModal('panel-export') */ }}>
                            <div className="qi-icon">📊</div>
                            <div className="qi-label">Export report</div>
                            <div className="qi-sub">Orders, commission</div>
                        </div>
                    </div>

                    <div className="sdiv mt2">This month</div>
                    <div className="grid g5">
                        <div className="kpi accent">
                            <div className="k-lbl">Sales MTD</div>
                            <div className="k-val">KES 4.79M</div>
                            <div className="k-sub up">▲ 18% vs May</div>
                            <div className="k-action"
                                onClick={() => { /* nav('performance',document.querySelector('[onclick*=performance]')) */ }}>View
                                target →</div>
                        </div>
                        <div className="kpi">
                            <div className="k-lbl">Monthly target</div>
                            <div className="k-val">KES 5.5M</div>
                            <div className="k-sub nt">87% achieved</div>
                        </div>
                        <div className="kpi">
                            <div className="k-lbl">Orders — MTD</div>
                            <div className="k-val">31</div>
                            <div className="k-sub up">▲ 4 more than May</div>
                            <div className="k-action" onClick={() => { /* nav('orders',document.querySelector('[onclick*=orders]')) */ }}>
                                View orders →</div>
                        </div>
                        <div className="kpi warn">
                            <div className="k-lbl">Commission — MTD</div>
                            <div className="k-val">KES 119,750</div>
                            <div className="k-sub nt">2.5% base rate</div>
                            <div className="k-action" onClick={() => { /* openModal('panel-commission') */ }}>Breakdown →</div>
                        </div>
                        <div className="kpi danger">
                            <div className="k-lbl">Blocked accounts</div>
                            <div className="k-val">1</div>
                            <div className="k-sub dn">Greenview — KES 218K order stuck</div>
                        </div>
                    </div>

                    <div className="sdiv mt">Account health</div>
                    <div className="grid g5">
                        <div className="kpi">
                            <div className="k-lbl">Active customers</div>
                            <div className="k-val">8</div>
                        </div>
                        <div className="kpi good">
                            <div className="k-lbl">Avg DSO — my book</div>
                            <div className="k-val">34.1 d</div>
                            <div className="k-sub up">Better than company avg</div>
                        </div>
                        <div className="kpi warn">
                            <div className="k-lbl">Near credit limit</div>
                            <div className="k-val">1</div>
                            <div className="k-sub dn">QuickStop — 82%</div>
                        </div>
                        <div className="kpi">
                            <div className="k-lbl">Upcoming visits</div>
                            <div className="k-val">4</div>
                            <div className="k-sub nt">This week</div>
                        </div>
                        <div className="kpi">
                            <div className="k-lbl">Rank on team</div>
                            <div className="k-val">#2 / 4</div>
                            <div className="k-sub nt">of active reps</div>
                        </div>
                    </div>

                    <div className="grid g-7-5 mt">
                        <div className="card">
                            <div className="ch">
                                <h3>Sales performance — last 8 weeks</h3>
                                <div className="ch-actions"><button className="btn btn-ghost"
                                        style={{ fontSize: '11px', padding: '5px 10px' }}
                                        onClick={() => { /* showToast('Switching to monthly view…','blue') */ }}>Monthly</button><button
                                        className="btn btn-ghost" style={{ fontSize: '11px', padding: '5px 10px' }}>Weekly</button>
                                </div>
                            </div>
                            <div className="cb"><canvas id="chSalesTrend" height="210"></canvas></div>
                        </div>
                        <div className="card">
                            <div className="ch">
                                <h3>Revenue by customer — MTD</h3>
                            </div>
                            <div className="cb"><canvas id="chCustomerSplit" height="210"></canvas></div>
                        </div>
                    </div>

                    <div className="grid g-7-5 mt">
                        <div className="card">
                            <div className="ch">
                                <h3>Priority actions</h3><span className="hint">5 total · 2 need attention today</span>
                            </div>
                            <div>
                                <div className="al-row">
                                    <div className="al-ic r">🔒</div>
                                    <div className="al-body">
                                        <div className="al-t">Greenview Wholesalers — order ORD-2026-1937 blocked (credit)
                                        </div>
                                        <div className="al-s">KES 218,000 order stuck since 08:19 · account over limit</div>
                                        <div className="al-actions"><button className="btn btn-danger"
                                                style={{ fontSize: '11px', padding: '4px 9px' }}
                                                onClick={() => { /* showToast('Notified Fred Kamotho (CFO) of blocked order urgency.','red') */ }}>Notify
                                                finance</button><button className="btn btn-ghost"
                                                style={{ fontSize: '11px', padding: '4px 9px' }}
                                                onClick={() => { /* openModal('panel-customer-profile') */ }}>View account</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="al-row">
                                    <div className="al-ic p">✅</div>
                                    <div className="al-body">
                                        <div className="al-t">Naivas Westgate credit increase — CFO recommended, awaiting
                                            Director</div>
                                        <div className="al-s">KES 2M → KES 3.5M · submitted 3 days ago</div>
                                        <div className="al-actions"><button className="btn btn-soft"
                                                style={{ fontSize: '11px', padding: '4px 9px' }}
                                                onClick={() => { /* showToast('Follow-up reminder sent to Director.','blue') */ }}>Follow
                                                up →</button></div>
                                    </div>
                                </div>
                                <div className="al-row">
                                    <div className="al-ic a">📦</div>
                                    <div className="al-body">
                                        <div className="al-t">Coca-Cola 500ml critically low (142 units) — may delay pending
                                            orders</div>
                                        <div className="al-s">Restock ETA 2 days · affects orders with CC-500ML lines</div>
                                        <div className="al-actions"><button className="btn btn-amber"
                                                style={{ fontSize: '11px', padding: '4px 9px' }}
                                                onClick={() => { /* openModal('panel-product-detail') */ }}>Check stock →</button></div>
                                    </div>
                                </div>
                                <div className="al-row">
                                    <div className="al-ic b">📍</div>
                                    <div className="al-body">
                                        <div className="al-t">4 customer visits scheduled this week — 1 overdue</div>
                                        <div className="al-s">Eldoret Retail Hub — last visited 12 days ago</div>
                                        <div className="al-actions"><button className="btn btn-blue"
                                                style={{ fontSize: '11px', padding: '4px 9px' }}
                                                onClick={() => { /* nav('visits',document.querySelector('[onclick*=visits]')) */ }}>View
                                                calendar →</button></div>
                                    </div>
                                </div>
                                <div className="al-row">
                                    <div className="al-ic g">🎯</div>
                                    <div className="al-body">
                                        <div className="al-t">KES 710,000 to reach monthly target</div>
                                        <div className="al-s">1 day left in June · 87% achieved</div>
                                        <div className="al-actions"><button className="btn btn-ghost"
                                                style={{ fontSize: '11px', padding: '4px 9px' }}
                                                onClick={() => { /* nav('performance',document.querySelector('[onclick*=performance]')) */ }}>View
                                                breakdown →</button></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="card">
                            <div className="ch">
                                <h3>Recent order activity</h3><span className="link-btn"
                                    onClick={() => { /* nav('orders',document.querySelector('[onclick*=orders]')) */ }}>All orders
                                    →</span>
                            </div>
                            <div>
                                <div className="feed-row">
                                    <div className="feed-av" style={{ background: '#2558A0' }}>✓</div>
                                    <div>
                                        <div className="feed-t">Order <b>ORD-2026-1936</b> — QuickStop Nakuru CBD dispatched
                                        </div>
                                        <div className="feed-s">34 min ago · KES 1,034,024 · <span
                                                style={{ color: 'var(--brand)', cursor: 'pointer' }}
                                                onClick={() => { /* openModal('panel-order-detail') */ }}>view</span></div>
                                    </div>
                                </div>
                                <div className="feed-row">
                                    <div className="feed-av" style={{ background: '#2A6540' }}>✓</div>
                                    <div>
                                        <div className="feed-t">Order <b>ORD-2026-1934</b> — Naivas Westgate credit approved
                                        </div>
                                        <div className="feed-s">51 min ago · KES 723,840 · awaiting dispatch</div>
                                    </div>
                                </div>
                                <div className="feed-row">
                                    <div className="feed-av" style={{ background: '#B03B24' }}>✕</div>
                                    <div>
                                        <div className="feed-t">Order <b>ORD-2026-1937</b> — Greenview blocked (over credit
                                            limit)</div>
                                        <div className="feed-s">1 hr ago · KES 252,880 · needs escalation</div>
                                    </div>
                                </div>
                                <div className="feed-row">
                                    <div className="feed-av" style={{ background: '#1E7E6E' }}>₭</div>
                                    <div>
                                        <div className="feed-t">Payment received — Naivas Westgate cleared KES 723,840</div>
                                        <div className="feed-s">2 hrs ago · via bank transfer</div>
                                    </div>
                                </div>
                                <div className="feed-row">
                                    <div className="feed-av" style={{ background: '#DB7328' }}>📍</div>
                                    <div>
                                        <div className="feed-t">Visit logged — Eldoret Retail Hub, reorder discussion</div>
                                        <div className="feed-s">Yesterday · follow-up in 1 week</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card mt">
                        <div className="ch">
                            <h3>My customer accounts</h3><span className="link-btn"
                                onClick={() => { /* nav('customers',document.querySelector('[onclick*=customers]')) */ }}>Full list
                                →</span>
                        </div>
                        <div className="tw card-pad">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Customer</th>
                                        <th>Region</th>
                                        <th>Revenue MTD</th>
                                        <th>Outstanding</th>
                                        <th>Credit utilisation</th>
                                        <th>Last order</th>
                                        <th>Status</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr onClick={() => { /* openModal('panel-customer-profile') */ }} style={{ cursor: 'pointer' }}>
                                        <td className="ts">Naivas Westgate</td>
                                        <td>Nairobi</td>
                                        <td className="tm">KES 2.91M</td>
                                        <td className="tm">KES 1.42M</td>
                                        <td>
                                            <div className="pbar"><span style={{ width: '71%' }}></span></div>
                                        </td>
                                        <td>Today</td>
                                        <td><span className="pill green">Active</span></td>
                                        <td><button className="btn btn-soft"
                                                style={{ fontSize: '10.5px', padding: '3px 8px' }}>View</button></td>
                                    </tr>
                                    <tr>
                                        <td className="ts">QuickStop Nakuru CBD</td>
                                        <td>Nakuru</td>
                                        <td className="tm">KES 1.88M</td>
                                        <td className="tm">KES 154.8K</td>
                                        <td>
                                            <div className="pbar warn"><span style={{ width: '82%' }}></span></div>
                                        </td>
                                        <td>Today</td>
                                        <td><span className="pill amber">Near limit</span></td>
                                        <td><button className="btn btn-soft" style={{ fontSize: '10.5px', padding: '3px 8px' }}
                                                onClick={() => { /* showToast('Opening QuickStop profile…','green') */ }}>View</button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="ts">Eldoret Retail Hub</td>
                                        <td>Eldoret</td>
                                        <td className="tm">KES 356.7K</td>
                                        <td className="tm">KES 98.4K</td>
                                        <td>
                                            <div className="pbar"><span style={{ width: '25%' }}></span></div>
                                        </td>
                                        <td>Jun 20</td>
                                        <td><span className="pill green">Active</span></td>
                                        <td><button className="btn btn-soft" style={{ fontSize: '10.5px', padding: '3px 8px' }}
                                                onClick={() => { /* showToast('Opening Eldoret profile…','green') */ }}>View</button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="ts" style={{ color: 'var(--red-dark)' }}>Greenview Wholesalers ⚠</td>
                                        <td>Kisumu</td>
                                        <td className="tm">KES 218K</td>
                                        <td className="tm" style={{ color: 'var(--red-dark)' }}>KES 612K</td>
                                        <td>
                                            <div className="pbar danger"><span style={{ width: '100%' }}></span></div>
                                        </td>
                                        <td>Today — blocked</td>
                                        <td><span className="pill red">Blocked</span></td>
                                        <td><button className="btn btn-danger" style={{ fontSize: '10.5px', padding: '3px 8px' }}
                                                onClick={() => { /* openModal('panel-customer-profile') */ }}>View</button></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/*  ════════════════════════════════════════════
     PAGE 2 — INTELLIGENCE
════════════════════════════════════════════  */}
                <section className="page" id="page-intelligence">
                    <div className="page-header">
                        <div className="ph-left">
                            <h2>Sales Intelligence</h2>
                            <p>Insights generated from your accounts, pipeline and field activity</p>
                        </div>
                        <div className="ph-actions"><button className="btn btn-primary"
                                onClick={() => { /* showToast('Running intelligence refresh…','green') */ }}>↻ Refresh now</button>
                        </div>
                    </div>

                    <div className="grid g-8-4">
                        <div>
                            <div className="stabs">
                                <button className="stab on" onClick={() => { /* filterDigest('all',this) */ }}>All insights (5)</button>
                                <button className="stab" onClick={() => { /* filterDigest('oppty',this) */ }}>Opportunities</button>
                                <button className="stab" onClick={() => { /* filterDigest('risk',this) */ }}>Risk</button>
                                <button className="stab" onClick={() => { /* filterDigest('stock',this) */ }}>Stock</button>
                                <button className="stab" onClick={() => { /* filterDigest('target',this) */ }}>Target</button>
                            </div>
                            <div id="digestList">
                                <div className="digest-card" data-type="oppty"
                                    onClick={() => { /* openIntelModal('Upsell Opportunity — Naivas Westgate','<p style=\'font-size:13px;line-height:1.65;color:var(--ink-soft);\'>Naivas Westgate purchase volume is trending +21% MoM and shelf data shows Tropikal Juice selling faster than they are currently ordering. Grace Muthoni has expressed interest in expanding the range. Suggested: pitch 2 additional Tropikal Juice SKUs on your next visit.</p>','Add to next order') */ }}>
                                    <div className="digest-head">
                                        <h4 className="digest-title">Naivas Westgate — Tropikal Juice range expansion
                                            opportunity</h4><span className="digest-tag oppty">Opportunity</span>
                                    </div>
                                    <div className="digest-body">Field data shows strong sell-through on Tropikal Juice at
                                        this outlet, but order volume hasn't kept pace. Grace has flagged interest
                                        verbally. Pitch additional SKUs on your next visit.</div>
                                    <div className="digest-actions"><button className="btn btn-green"
                                            style={{ fontSize: '11px', padding: '4px 10px' }}
                                            onClick={() => { /* event.stopPropagation();openModal('panel-new-order') */ }}>Build order
                                            →</button></div>
                                    <div className="digest-meta">Field + sales data · Confidence 84% · Generated today</div>
                                </div>
                                <div className="digest-card" data-type="risk"
                                    onClick={() => { /* openIntelModal('Risk — Greenview Wholesalers Blocked Order','<p style=\'font-size:13px;line-height:1.65;color:var(--ink-soft);\'>ORD-2026-1937 (KES 218,000) has been blocked since 08:19 due to the account exceeding its credit limit. Greenview is 64 days overdue on a separate KES 612,000 invoice and is currently being escalated by Finance. This order is unlikely to be approved until the overdue balance is addressed.</p>','Escalate with finance') */ }}>
                                    <div className="digest-head">
                                        <h4 className="digest-title">Greenview Wholesalers — order stuck, unlikely to clear
                                            soon</h4><span className="digest-tag risk">Risk</span>
                                    </div>
                                    <div className="digest-body">This account is under active collections escalation.
                                        Recommend holding off on new pitches to Greenview until the overdue balance is
                                        resolved, to avoid further blocked orders.</div>
                                    <div className="digest-actions"><button className="btn btn-danger"
                                            style={{ fontSize: '11px', padding: '4px 10px' }}
                                            onClick={() => { /* event.stopPropagation();openModal('panel-customer-profile') */ }}>View
                                            account →</button></div>
                                    <div className="digest-meta">Credit control · Confidence 95%</div>
                                </div>
                                <div className="digest-card" data-type="stock"
                                    onClick={() => { /* openIntelModal('Stock Signal — Coca-Cola 500ml','<p style=\'font-size:13px;line-height:1.65;color:var(--ink-soft);\'>Only 142 units in stock against typical order sizes of 100-180 units. Two of your pending orders include this SKU. Consider proactively messaging Naivas Westgate and QuickStop about a 2-day delay risk, or substituting an alternative pack size.</p>','Notify affected customers') */ }}>
                                    <div className="digest-head">
                                        <h4 className="digest-title">Coca-Cola 500ml — low stock may delay 2 of your pending
                                            orders</h4><span className="digest-tag stock">Stock</span>
                                    </div>
                                    <div className="digest-body">142 units on hand. Restock ETA 2 days. Proactively
                                        informing affected customers now avoids a surprised call later.</div>
                                    <div className="digest-actions"><button className="btn btn-amber"
                                            style={{ fontSize: '11px', padding: '4px 10px' }}
                                            onClick={() => { /* event.stopPropagation();openModal('panel-product-detail') */ }}>Check
                                            stock →</button></div>
                                    <div className="digest-meta">Inventory module · Updated hourly</div>
                                </div>
                                <div className="digest-card" data-type="target"
                                    onClick={() => { /* openIntelModal('Target Signal — June Close','<p style=\'font-size:13px;line-height:1.65;color:var(--ink-soft);\'>You need KES 710,000 in delivered orders by end of day tomorrow to hit 100% of your June target. Naivas Westgate\\'s ORD-2026-1934 (KES 723,840) is dispatch-ready and would close the gap once delivered — currently awaiting warehouse pick.</p>','View order status') */ }}>
                                    <div className="digest-head">
                                        <h4 className="digest-title">One dispatch away from target — ORD-2026-1934 would
                                            close the gap</h4><span className="digest-tag target">Target</span>
                                    </div>
                                    <div className="digest-body">If the Naivas Westgate order ships and delivers before
                                        month-end, you'll cross 100% of target. Consider following up with the warehouse
                                        team on pick priority.</div>
                                    <div className="digest-actions"><button className="btn btn-blue"
                                            style={{ fontSize: '11px', padding: '4px 10px' }}
                                            onClick={() => { /* event.stopPropagation();openModal('panel-order-detail') */ }}>View order
                                            →</button></div>
                                    <div className="digest-meta">Performance model · High confidence</div>
                                </div>
                                <div className="digest-card" data-type="oppty"
                                    onClick={() => { /* openIntelModal('Visit Reminder — Eldoret Retail Hub','<p style=\'font-size:13px;line-height:1.65;color:var(--ink-soft);\'>Eldoret Retail Hub has not been visited in 12 days, above your usual 7-day cadence for this account. Order frequency has slowed slightly. A check-in visit could surface any issues before they affect the relationship.</p>','Schedule visit') */ }}>
                                    <div className="digest-head">
                                        <h4 className="digest-title">Eldoret Retail Hub — overdue for a visit (12 days)</h4>
                                        <span className="digest-tag oppty">Relationship</span>
                                    </div>
                                    <div className="digest-body">Slightly slower ordering pace since your last visit. A
                                        proactive check-in tends to surface small issues before they grow.</div>
                                    <div className="digest-actions"><button className="btn btn-soft"
                                            style={{ fontSize: '11px', padding: '4px 10px' }}
                                            onClick={() => { /* event.stopPropagation();openModal('panel-log-visit') */ }}>Log /
                                            schedule →</button></div>
                                    <div className="digest-meta">Visit cadence model · Confidence 79%</div>
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                            <div className="card">
                                <div className="ch">
                                    <h3>This week's visits</h3>
                                </div>
                                <div className="card-pad">
                                    <div className="cal-strip">
                                        <div className="cal-day today has-event">
                                            <div className="cd-dow">Tue</div>
                                            <div className="cd-num">30</div>
                                            <div className="cd-dot"></div>
                                        </div>
                                        <div className="cal-day has-event">
                                            <div className="cd-dow">Wed</div>
                                            <div className="cd-num">1</div>
                                            <div className="cd-dot"></div>
                                        </div>
                                        <div className="cal-day">
                                            <div className="cd-dow">Thu</div>
                                            <div className="cd-num">2</div>
                                        </div>
                                        <div className="cal-day has-event">
                                            <div className="cd-dow">Fri</div>
                                            <div className="cd-num">3</div>
                                            <div className="cd-dot"></div>
                                        </div>
                                    </div>
                                    <div className="cal-event">
                                        <div className="ce-time">11:30</div>
                                        <div className="ce-bar" style={{ background: 'var(--brand)' }}></div>
                                        <div>
                                            <div className="ce-t">Naivas Westgate — account review</div>
                                            <div className="ce-s">Credit discussion with Grace</div>
                                        </div>
                                    </div>
                                    <div className="cal-event">
                                        <div className="ce-time">Wed 9am</div>
                                        <div className="ce-bar" style={{ background: 'var(--amber)' }}></div>
                                        <div>
                                            <div className="ce-t">Eldoret Retail Hub — overdue visit</div>
                                            <div className="ce-s">Check-in, reorder discussion</div>
                                        </div>
                                    </div>
                                    <div className="cal-event">
                                        <div className="ce-time">Fri 2pm</div>
                                        <div className="ce-bar" style={{ background: 'var(--blue)' }}></div>
                                        <div>
                                            <div className="ce-t">QuickStop Nakuru CBD</div>
                                            <div className="ce-s">Monthly relationship visit</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/*  ════════════════════════════════════════════
     PAGE 3 — MY ORDERS
════════════════════════════════════════════  */}
                <section className="page" id="page-orders">
                    <div className="page-header">
                        <div className="ph-left">
                            <h2>My Orders</h2>
                            <p>31 orders this month · 9 currently active</p>
                        </div>
                        <div className="ph-actions"><button className="btn btn-ghost" onClick={() => { /* openModal('panel-export') */ }}>↓
                                Export CSV</button><button className="btn btn-primary"
                                onClick={() => { /* openModal('panel-new-order') */ }}>+ New order</button></div>
                    </div>

                    <div className="grid g5">
                        <div className="kpi">
                            <div className="k-lbl">Awaiting dispatch</div>
                            <div className="k-val">3</div>
                        </div>
                        <div className="kpi">
                            <div className="k-lbl">In transit</div>
                            <div className="k-val">4</div>
                        </div>
                        <div className="kpi accent">
                            <div className="k-lbl">Delivered — MTD</div>
                            <div className="k-val">24</div>
                        </div>
                        <div className="kpi danger">
                            <div className="k-lbl">Blocked — credit</div>
                            <div className="k-val">1</div>
                            <div className="k-action" onClick={() => { /* openModal('panel-customer-profile') */ }}>Review →</div>
                        </div>
                        <div className="kpi">
                            <div className="k-lbl">MTD value</div>
                            <div className="k-val">KES 4.79M</div>
                        </div>
                    </div>

                    <div className="stabs mt2">
                        <button className="stab on" onClick={() => { /* filterOrders('all',this) */ }}>All (9)</button>
                        <button className="stab" onClick={() => { /* filterOrders('ready',this) */ }}>Dispatch ready</button>
                        <button className="stab" onClick={() => { /* filterOrders('transit',this) */ }}>In transit</button>
                        <button className="stab" onClick={() => { /* filterOrders('blocked',this) */ }}>Blocked</button>
                    </div>

                    <div className="card">
                        <div className="tw card-pad">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Order #</th>
                                        <th>Customer</th>
                                        <th>SKUs</th>
                                        <th>Value</th>
                                        <th>VAT</th>
                                        <th>Total</th>
                                        <th>Credit check</th>
                                        <th>Status</th>
                                        <th>Created</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr data-b="ready">
                                        <td className="tm">ORD-2026-1934</td>
                                        <td className="ts">Naivas Westgate</td>
                                        <td>14</td>
                                        <td className="tm">KES 624,000</td>
                                        <td className="tm">KES 99,840</td>
                                        <td className="tm">KES 723,840</td>
                                        <td><span className="pill green">Approved</span></td>
                                        <td><span className="pill blue">Dispatch ready</span></td>
                                        <td>07:42</td>
                                        <td><button className="btn btn-soft" style={{ fontSize: '11px', padding: '4px 9px' }}
                                                onClick={() => { /* openModal('panel-order-detail') */ }}>View</button></td>
                                    </tr>
                                    <tr data-b="transit">
                                        <td className="tm">ORD-2026-1936</td>
                                        <td className="ts">QuickStop Nakuru CBD</td>
                                        <td>22</td>
                                        <td className="tm">KES 891,400</td>
                                        <td className="tm">KES 142,624</td>
                                        <td className="tm">KES 1,034,024</td>
                                        <td><span className="pill green">Approved</span></td>
                                        <td><span className="pill teal">In transit</span></td>
                                        <td>08:10</td>
                                        <td><button className="btn btn-soft" style={{ fontSize: '11px', padding: '4px 9px' }}
                                                onClick={() => { /* showToast('Opening ORD-2026-1936…','green') */ }}>View</button></td>
                                    </tr>
                                    <tr data-b="blocked">
                                        <td className="tm">ORD-2026-1937</td>
                                        <td className="ts" style={{ color: 'var(--red-dark)' }}>Greenview Wholesalers</td>
                                        <td>6</td>
                                        <td className="tm">KES 218,000</td>
                                        <td className="tm">KES 34,880</td>
                                        <td className="tm">KES 252,880</td>
                                        <td><span className="pill red">BLOCKED</span></td>
                                        <td><span className="pill red">Blocked — credit</span></td>
                                        <td>08:19</td>
                                        <td><button className="btn btn-danger" style={{ fontSize: '11px', padding: '4px 9px' }}
                                                onClick={() => { /* showToast('Escalation sent to Fred Kamotho (CFO).','red') */ }}>Escalate</button>
                                        </td>
                                    </tr>
                                    <tr data-b="ready">
                                        <td className="tm">ORD-2026-1942</td>
                                        <td className="ts">Naivas Westgate</td>
                                        <td>8</td>
                                        <td className="tm">KES 312,600</td>
                                        <td className="tm">KES 50,016</td>
                                        <td className="tm">KES 362,616</td>
                                        <td><span className="pill green">Approved</span></td>
                                        <td><span className="pill grey">Draft</span></td>
                                        <td>09:02</td>
                                        <td><button className="btn btn-soft" style={{ fontSize: '11px', padding: '4px 9px' }}
                                                onClick={() => { /* showToast('Opening draft…','green') */ }}>Edit</button></td>
                                    </tr>
                                    <tr data-b="transit">
                                        <td className="tm">ORD-2026-1928</td>
                                        <td className="ts">Eldoret Retail Hub</td>
                                        <td>11</td>
                                        <td className="tm">KES 356,700</td>
                                        <td className="tm">KES 57,072</td>
                                        <td className="tm">KES 413,772</td>
                                        <td><span className="pill green">Approved</span></td>
                                        <td><span className="pill teal">In transit</span></td>
                                        <td>Jun 29</td>
                                        <td><button className="btn btn-soft" style={{ fontSize: '11px', padding: '4px 9px' }}
                                                onClick={() => { /* showToast('Opening ORD-2026-1928…','green') */ }}>View</button></td>
                                    </tr>
                                    <tr data-b="ready" style={{ opacity: '.7' }}>
                                        <td className="tm">ORD-2026-1902</td>
                                        <td className="ts">Naivas Westgate</td>
                                        <td>16</td>
                                        <td className="tm">KES 528,000</td>
                                        <td className="tm">KES 84,480</td>
                                        <td className="tm">KES 612,480</td>
                                        <td><span className="pill green">Approved</span></td>
                                        <td><span className="pill teal">Delivered</span></td>
                                        <td>Jun 24</td>
                                        <td><button className="btn btn-soft" style={{ fontSize: '11px', padding: '4px 9px' }}
                                                onClick={() => { /* showToast('Opening ORD-2026-1902…','green') */ }}>View</button></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/*  ════════════════════════════════════════════
     PAGE 4 — CUSTOMERS
════════════════════════════════════════════  */}
                <section className="page" id="page-customers">
                    <div className="page-header">
                        <div className="ph-left">
                            <h2>Customers</h2>
                            <p>8 accounts assigned to you · KES 8.3M total credit extended</p>
                        </div>
                        <div className="ph-actions"><button className="btn btn-primary"
                                onClick={() => { /* showToast('New customer onboarding form opened.','green') */ }}>+ New
                                customer</button></div>
                    </div>

                    <div className="grid g4">
                        <div className="kpi accent">
                            <div className="k-lbl">Active accounts</div>
                            <div className="k-val">8</div>
                        </div>
                        <div className="kpi">
                            <div className="k-lbl">Total revenue MTD</div>
                            <div className="k-val">KES 4.79M</div>
                        </div>
                        <div className="kpi warn">
                            <div className="k-lbl">Near credit limit</div>
                            <div className="k-val">1</div>
                        </div>
                        <div className="kpi danger">
                            <div className="k-lbl">Blocked</div>
                            <div className="k-val">1</div>
                        </div>
                    </div>

                    <div className="card mt">
                        <div className="tw card-pad">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Customer</th>
                                        <th>Region</th>
                                        <th>Contact</th>
                                        <th>Revenue MTD</th>
                                        <th>Credit limit</th>
                                        <th>Utilisation</th>
                                        <th>DSO</th>
                                        <th>Last visit</th>
                                        <th>Status</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr onClick={() => { /* openModal('panel-customer-profile') */ }} style={{ cursor: 'pointer' }}>
                                        <td className="ts">Naivas Westgate</td>
                                        <td>Nairobi</td>
                                        <td>Grace Muthoni</td>
                                        <td className="tm">KES 2.91M</td>
                                        <td className="tm">KES 2.0M</td>
                                        <td>
                                            <div className="pbar"><span style={{ width: '71%' }}></span></div>
                                        </td>
                                        <td>28d</td>
                                        <td>Today</td>
                                        <td><span className="pill green">Active</span></td>
                                        <td><button className="btn btn-soft"
                                                style={{ fontSize: '10.5px', padding: '3px 8px' }}>View</button></td>
                                    </tr>
                                    <tr>
                                        <td className="ts">QuickStop Nakuru CBD</td>
                                        <td>Nakuru</td>
                                        <td>Peter Mwaura</td>
                                        <td className="tm">KES 1.88M</td>
                                        <td className="tm">KES 500K</td>
                                        <td>
                                            <div className="pbar warn"><span style={{ width: '82%' }}></span></div>
                                        </td>
                                        <td>33d</td>
                                        <td>3 days ago</td>
                                        <td><span className="pill amber">Near limit</span></td>
                                        <td><button className="btn btn-soft" style={{ fontSize: '10.5px', padding: '3px 8px' }}
                                                onClick={() => { /* showToast('Opening QuickStop profile…','green') */ }}>View</button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="ts">Eldoret Retail Hub</td>
                                        <td>Eldoret</td>
                                        <td>Susan Chepkoech</td>
                                        <td className="tm">KES 356.7K</td>
                                        <td className="tm">KES 400K</td>
                                        <td>
                                            <div className="pbar"><span style={{ width: '25%' }}></span></div>
                                        </td>
                                        <td>28d</td>
                                        <td style={{ color: 'var(--amber-dark)' }}>12 days ago ⚠</td>
                                        <td><span className="pill green">Active</span></td>
                                        <td><button className="btn btn-soft" style={{ fontSize: '10.5px', padding: '3px 8px' }}
                                                onClick={() => { /* showToast('Opening Eldoret profile…','green') */ }}>View</button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="ts" style={{ color: 'var(--red-dark)' }}>Greenview Wholesalers</td>
                                        <td>Kisumu</td>
                                        <td>Joseph Omari</td>
                                        <td className="tm">KES 218K</td>
                                        <td className="tm">KES 800K</td>
                                        <td>
                                            <div className="pbar danger"><span style={{ width: '100%' }}></span></div>
                                        </td>
                                        <td style={{ color: 'var(--red-dark)' }}>64d</td>
                                        <td>18 days ago</td>
                                        <td><span className="pill red">Blocked</span></td>
                                        <td><button className="btn btn-danger" style={{ fontSize: '10.5px', padding: '3px 8px' }}
                                                onClick={() => { /* openModal('panel-customer-profile') */ }}>View</button></td>
                                    </tr>
                                    <tr>
                                        <td className="ts">Rift Valley Traders</td>
                                        <td>Nakuru</td>
                                        <td>Mary Wangui</td>
                                        <td className="tm">KES 142.3K</td>
                                        <td className="tm">KES 350K</td>
                                        <td>
                                            <div className="pbar"><span style={{ width: '31%' }}></span></div>
                                        </td>
                                        <td>22d</td>
                                        <td>5 days ago</td>
                                        <td><span className="pill green">Active</span></td>
                                        <td><button className="btn btn-soft" style={{ fontSize: '10.5px', padding: '3px 8px' }}
                                                onClick={() => { /* showToast('Opening Rift Valley profile…','green') */ }}>View</button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/*  ════════════════════════════════════════════
     PAGE 5 — PRODUCT CATALOG
════════════════════════════════════════════  */}
                <section className="page" id="page-catalog">
                    <div className="page-header">
                        <div className="ph-left">
                            <h2>Product Catalog</h2>
                            <p>412 active SKUs · live stock levels from warehouse</p>
                        </div>
                        <div className="ph-actions"><button className="btn btn-primary" onClick={() => { /* openModal('panel-new-order') */ }}>+
                                Build order</button></div>
                    </div>

                    <div className="stabs">
                        <button className="stab on">All categories</button>
                        <button className="stab">Beverages</button>
                        <button className="stab">Dairy</button>
                        <button className="stab">Cooking</button>
                        <button className="stab">Household</button>
                    </div>

                    <div className="grid g4">
                        <div className="prod-card" onClick={() => { /* openModal('panel-product-detail') */ }}>
                            <div className="prod-thumb">🥤</div>
                            <div className="prod-name">Coca-Cola 500ml ×24pk</div>
                            <div className="prod-price">KES 1,800 · <span style={{ color: 'var(--red-dark)' }}>142 in stock —
                                    critical</span></div>
                        </div>
                        <div className="prod-card" onClick={() => { /* showToast('Opening Brookside Milk detail…','green') */ }}>
                            <div className="prod-thumb">🥛</div>
                            <div className="prod-name">Brookside Milk 500ml</div>
                            <div className="prod-price">KES 550 · 890 in stock</div>
                        </div>
                        <div className="prod-card" onClick={() => { /* showToast('Opening Bidco Cooking Oil detail…','green') */ }}>
                            <div className="prod-thumb">🛢️</div>
                            <div className="prod-name">Bidco Cooking Oil 2L</div>
                            <div className="prod-price">KES 420 · <span style={{ color: 'var(--amber-dark)' }}>310 in stock —
                                    low</span></div>
                        </div>
                        <div className="prod-card" onClick={() => { /* showToast('Opening Tropikal Juice detail…','green') */ }}>
                            <div className="prod-thumb">🧃</div>
                            <div className="prod-name">Tropikal Juice 1L</div>
                            <div className="prod-price">KES 835 · 600 in stock</div>
                        </div>
                        <div className="prod-card" onClick={() => { /* showToast('Opening Sunlight Dish Soap detail…','green') */ }}>
                            <div className="prod-thumb">🧴</div>
                            <div className="prod-name">Sunlight Dish Soap 750ml</div>
                            <div className="prod-price">KES 320 · 2,140 in stock</div>
                        </div>
                        <div className="prod-card" onClick={() => { /* showToast('Opening Soko Sugar detail…','green') */ }}>
                            <div className="prod-thumb">🍬</div>
                            <div className="prod-name">Soko Sugar 400g</div>
                            <div className="prod-price">KES 340 · 1,450 in stock</div>
                        </div>
                        <div className="prod-card" onClick={() => { /* showToast('Opening Mumias Sugar detail…','green') */ }}>
                            <div className="prod-thumb">🍚</div>
                            <div className="prod-name">Mumias Sugar 1kg</div>
                            <div className="prod-price">KES 720 · 2,800 in stock</div>
                        </div>
                        <div className="prod-card" onClick={() => { /* showToast('Opening full catalog search…','green') */ }}
                            style={{ alignItems: 'center', justifyContent: 'center', color: 'var(--ink-faint)' }}>
                            <div className="prod-thumb">➕</div>
                            <div className="prod-name">View all 412 SKUs</div>
                            <div className="prod-price">Search & filter</div>
                        </div>
                    </div>
                </section>

                {/*  ════════════════════════════════════════════
     PAGE 6 — DISPATCH TRACKING
════════════════════════════════════════════  */}
                <section className="page" id="page-dispatch">
                    <div className="page-header">
                        <div className="ph-left">
                            <h2>Dispatch Tracking</h2>
                            <p>Where your orders are, in real time</p>
                        </div>
                    </div>

                    <div className="grid g4">
                        <div className="kpi">
                            <div className="k-lbl">Awaiting pick</div>
                            <div className="k-val">3</div>
                        </div>
                        <div className="kpi accent">
                            <div className="k-lbl">In transit</div>
                            <div className="k-val">4</div>
                        </div>
                        <div className="kpi good">
                            <div className="k-lbl">Delivered today</div>
                            <div className="k-val">2</div>
                        </div>
                        <div className="kpi warn">
                            <div className="k-lbl">Delayed</div>
                            <div className="k-val">1</div>
                            <div className="k-sub dn">Route NRB-03 +18min</div>
                        </div>
                    </div>

                    <div className="card mt">
                        <div className="tw card-pad">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Order #</th>
                                        <th>Customer</th>
                                        <th>Stage</th>
                                        <th>Driver</th>
                                        <th>ETA</th>
                                        <th>Progress</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="tm">ORD-2026-1934</td>
                                        <td className="ts">Naivas Westgate</td>
                                        <td><span className="pill blue">Awaiting pick</span></td>
                                        <td>—</td>
                                        <td>Today, 3pm</td>
                                        <td>
                                            <div className="pbar"><span style={{ width: '20%' }}></span></div>
                                        </td>
                                        <td><button className="btn btn-soft" style={{ fontSize: '10.5px', padding: '3px 8px' }}
                                                onClick={() => { /* openModal('panel-order-detail') */ }}>View</button></td>
                                    </tr>
                                    <tr>
                                        <td className="tm">ORD-2026-1936</td>
                                        <td className="ts">QuickStop Nakuru CBD</td>
                                        <td><span className="pill teal">In transit</span></td>
                                        <td>Dennis Kiprop</td>
                                        <td>12:40pm</td>
                                        <td>
                                            <div className="pbar"><span style={{ width: '60%' }}></span></div>
                                        </td>
                                        <td><button className="btn btn-soft" style={{ fontSize: '10.5px', padding: '3px 8px' }}
                                                onClick={() => { /* showToast('Live tracking opened.','blue') */ }}>Track</button></td>
                                    </tr>
                                    <tr>
                                        <td className="tm">ORD-2026-1928</td>
                                        <td className="ts">Eldoret Retail Hub</td>
                                        <td><span className="pill amber">Delayed</span></td>
                                        <td>Esther Achieng</td>
                                        <td>1:15pm (+18min)</td>
                                        <td>
                                            <div className="pbar warn"><span style={{ width: '43%' }}></span></div>
                                        </td>
                                        <td><button className="btn btn-amber" style={{ fontSize: '10.5px', padding: '3px 8px' }}
                                                onClick={() => { /* showToast('Customer notified of slight delay.','amber') */ }}>Notify
                                                customer</button></td>
                                    </tr>
                                    <tr style={{ opacity: '.7' }}>
                                        <td className="tm">ORD-2026-1902</td>
                                        <td className="ts">Naivas Westgate</td>
                                        <td><span className="pill green">Delivered</span></td>
                                        <td>Peter Mwangi</td>
                                        <td>Delivered 9:02am</td>
                                        <td>
                                            <div className="pbar good"><span style={{ width: '100%' }}></span></div>
                                        </td>
                                        <td><button className="btn btn-ghost" style={{ fontSize: '10.5px', padding: '3px 8px' }}
                                                onClick={() => { /* showToast('Delivery confirmation opened.','green') */ }}>View
                                                POD</button></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/*  ════════════════════════════════════════════
     PAGE 7 — CREDIT REQUESTS
════════════════════════════════════════════  */}
                <section className="page" id="page-credit">
                    <div className="page-header">
                        <div className="ph-left">
                            <h2>Credit Requests</h2>
                            <p>Track and submit credit limit increase requests for your accounts</p>
                        </div>
                        <div className="ph-actions"><button className="btn btn-primary"
                                onClick={() => { /* openModal('panel-credit-request') */ }}>+ New request</button></div>
                    </div>

                    <div className="card">
                        <div className="ch">
                            <h3>Pending & recent requests</h3>
                        </div>
                        <div className="tw card-pad">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Customer</th>
                                        <th>Current limit</th>
                                        <th>Requested</th>
                                        <th>Submitted</th>
                                        <th>Status</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="ts">Naivas Westgate</td>
                                        <td className="tm">KES 2,000,000</td>
                                        <td className="tm">KES 3,500,000</td>
                                        <td>3 days ago</td>
                                        <td><span className="pill amber">CFO recommended — awaiting Director</span></td>
                                        <td><button className="btn btn-soft" style={{ fontSize: '10.5px', padding: '3px 8px' }}
                                                onClick={() => { /* showToast('Follow-up reminder sent.','blue') */ }}>Follow
                                                up</button></td>
                                    </tr>
                                    <tr>
                                        <td className="ts">Rift Valley Traders</td>
                                        <td className="tm">KES 350,000</td>
                                        <td className="tm">KES 500,000</td>
                                        <td>2 weeks ago</td>
                                        <td><span className="pill green">Approved ✓</span></td>
                                        <td><button className="btn btn-ghost" style={{ fontSize: '10.5px', padding: '3px 8px' }}
                                                onClick={() => { /* showToast('Opening approval record…','green') */ }}>View</button>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="ts">QuickStop Nakuru CBD</td>
                                        <td className="tm">KES 400,000</td>
                                        <td className="tm">KES 500,000</td>
                                        <td>1 month ago</td>
                                        <td><span className="pill green">Approved ✓</span></td>
                                        <td><button className="btn btn-ghost" style={{ fontSize: '10.5px', padding: '3px 8px' }}
                                                onClick={() => { /* showToast('Opening approval record…','green') */ }}>View</button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/*  ════════════════════════════════════════════
     PAGE 8 — PERFORMANCE
════════════════════════════════════════════  */}
                <section className="page" id="page-performance">
                    <div className="page-header">
                        <div className="ph-left">
                            <h2>Performance</h2>
                            <p>June 2026 · target tracking, commission, team leaderboard</p>
                        </div>
                        <div className="ph-actions"><button className="btn btn-primary"
                                onClick={() => { /* openModal('panel-commission') */ }}>💰 Commission breakdown</button></div>
                    </div>

                    <div className="grid g4">
                        <div className="kpi accent">
                            <div className="k-lbl">Monthly target</div>
                            <div className="k-val">KES 5.5M</div>
                            <div className="k-sub nt">87% achieved</div>
                        </div>
                        <div className="kpi">
                            <div className="k-lbl">Sales MTD</div>
                            <div className="k-val">KES 4.79M</div>
                            <div className="k-sub up">▲ 18% vs May</div>
                        </div>
                        <div className="kpi warn">
                            <div className="k-lbl">Gap to target</div>
                            <div className="k-val">KES 710K</div>
                            <div className="k-sub dn">1 day left</div>
                        </div>
                        <div className="kpi good">
                            <div className="k-lbl">Commission MTD</div>
                            <div className="k-val">KES 119,750</div>
                        </div>
                    </div>

                    <div className="card mt">
                        <div className="ch">
                            <h3>Target progress</h3>
                        </div>
                        <div className="card-pad">
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', marginBottom: '6px' }}>
                                <span>KES 4,790,000 of KES 5,500,000</span><span
                                    style={{ fontWeight: '700', color: 'var(--brand)' }}>87%</span></div>
                            <div className="pbar" style={{ height: '10px' }}><span style={{ width: '87%' }}></span></div>
                        </div>
                    </div>

                    <div className="grid g-7-5 mt">
                        <div className="card">
                            <div className="ch">
                                <h3>Sales trend vs target — 6 months</h3>
                            </div>
                            <div className="cb"><canvas id="chTargetTrend" height="220"></canvas></div>
                        </div>
                        <div className="card">
                            <div className="ch">
                                <h3>Team leaderboard — June</h3>
                            </div>
                            <div className="card-pad">
                                <div className="leaderboard-row">
                                    <div className="lb-rank gold">1</div>
                                    <div style={{ flex: '1' }}>
                                        <div style={{ fontWeight: '700', fontSize: '12.5px' }}>Faith Chebet</div>
                                        <div style={{ fontSize: '11px', color: 'var(--ink-faint)' }}>KES 5.94M · 108% of target
                                        </div>
                                    </div>
                                </div>
                                <div className="leaderboard-row"
                                    style={{ background: 'var(--brand-soft)', borderRadius: '8px', padding: '10px 8px' }}>
                                    <div className="lb-rank silver">2</div>
                                    <div style={{ flex: '1' }}>
                                        <div style={{ fontWeight: '700', fontSize: '12.5px' }}>Brian Otieno (you)</div>
                                        <div style={{ fontSize: '11px', color: 'var(--ink-faint)' }}>KES 4.79M · 87% of target
                                        </div>
                                    </div>
                                </div>
                                <div className="leaderboard-row">
                                    <div className="lb-rank bronze">3</div>
                                    <div style={{ flex: '1' }}>
                                        <div style={{ fontWeight: '700', fontSize: '12.5px' }}>Daniel Mutiso</div>
                                        <div style={{ fontSize: '11px', color: 'var(--ink-faint)' }}>KES 4.21M · 81% of target
                                        </div>
                                    </div>
                                </div>
                                <div className="leaderboard-row">
                                    <div className="lb-rank">4</div>
                                    <div style={{ flex: '1' }}>
                                        <div style={{ fontWeight: '700', fontSize: '12.5px' }}>Lucy Wanjiru</div>
                                        <div style={{ fontSize: '11px', color: 'var(--ink-faint)' }}>KES 3.02M · 68% of target
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/*  ════════════════════════════════════════════
     PAGE 9 — VISITS & CALENDAR
════════════════════════════════════════════  */}
                <section className="page" id="page-visits">
                    <div className="page-header">
                        <div className="ph-left">
                            <h2>Visits & Calendar</h2>
                            <p>Schedule, log and track customer visits</p>
                        </div>
                        <div className="ph-actions"><button className="btn btn-ghost" onClick={() => { /* openModal('panel-schedule') */ }}>🔁
                                Set recurring visit</button><button className="btn btn-primary"
                                onClick={() => { /* openModal('panel-log-visit') */ }}>+ Log visit</button></div>
                    </div>

                    <div className="grid g4">
                        <div className="kpi accent">
                            <div className="k-lbl">Visits this month</div>
                            <div className="k-val">19</div>
                        </div>
                        <div className="kpi">
                            <div className="k-lbl">Scheduled this week</div>
                            <div className="k-val">4</div>
                        </div>
                        <div className="kpi warn">
                            <div className="k-lbl">Overdue check-ins</div>
                            <div className="k-val">1</div>
                            <div className="k-sub dn">Eldoret — 12 days</div>
                        </div>
                        <div className="kpi">
                            <div className="k-lbl">Avg visit cadence</div>
                            <div className="k-val">9 days</div>
                        </div>
                    </div>

                    <div className="card mt">
                        <div className="ch">
                            <h3>Visit history</h3>
                        </div>
                        <div className="tw card-pad">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Customer</th>
                                        <th>Purpose</th>
                                        <th>Outcome</th>
                                        <th>Follow-up</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="tm">Jun 29</td>
                                        <td className="ts">Eldoret Retail Hub</td>
                                        <td>Reorder discussion</td>
                                        <td>Interested in juice range expansion</td>
                                        <td><span className="pill amber">1 week</span></td>
                                    </tr>
                                    <tr>
                                        <td className="tm">Jun 27</td>
                                        <td className="ts">Naivas Westgate</td>
                                        <td>Relationship check-in</td>
                                        <td>Positive, discussed credit increase</td>
                                        <td><span className="pill grey">None</span></td>
                                    </tr>
                                    <tr>
                                        <td className="tm">Jun 24</td>
                                        <td className="ts">QuickStop Nakuru CBD</td>
                                        <td>Payment follow-up</td>
                                        <td>Payment confirmed same day</td>
                                        <td><span className="pill grey">None</span></td>
                                    </tr>
                                    <tr>
                                        <td className="tm">Jun 20</td>
                                        <td className="ts">Rift Valley Traders</td>
                                        <td>New product pitch</td>
                                        <td>Added Sunlight Dish Soap to next order</td>
                                        <td><span className="pill grey">None</span></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/*  ════════════════════════════════════════════
     PAGE 10 — REPORTS
════════════════════════════════════════════  */}
                <section className="page" id="page-reports">
                    <div className="page-header">
                        <div className="ph-left">
                            <h2>Reports</h2>
                            <p>Export your sales, customer and commission data</p>
                        </div>
                    </div>
                    <div className="qa-grid">
                        <div className="qa-item" onClick={() => { /* openModal('panel-export') */ }}>
                            <div className="qi-icon">📦</div>
                            <div className="qi-label">My orders</div>
                            <div className="qi-sub">Excel export</div>
                        </div>
                        <div className="qa-item" onClick={() => { /* openModal('panel-export') */ }}>
                            <div className="qi-icon">🏬</div>
                            <div className="qi-label">Customer list</div>
                            <div className="qi-sub">Excel export</div>
                        </div>
                        <div className="qa-item" onClick={() => { /* openModal('panel-export') */ }}>
                            <div className="qi-icon">💰</div>
                            <div className="qi-label">Commission statement</div>
                            <div className="qi-sub">PDF export</div>
                        </div>
                        <div className="qa-item" onClick={() => { /* openModal('panel-export') */ }}>
                            <div className="qi-icon">📍</div>
                            <div className="qi-label">Visit log</div>
                            <div className="qi-sub">PDF export</div>
                        </div>
                        <div className="qa-item" onClick={() => { /* openModal('panel-export') */ }}>
                            <div className="qi-icon">🎯</div>
                            <div className="qi-label">Target report</div>
                            <div className="qi-sub">PDF export</div>
                        </div>
                    </div>
                </section>

                {/*  ════════════════════════════════════════════
     PAGE 11 — SETTINGS
════════════════════════════════════════════  */}
                <section className="page" id="page-settings">
                    <div className="page-header">
                        <div className="ph-left">
                            <h2>Settings</h2>
                            <p>Notification preferences and defaults</p>
                        </div>
                        <div className="ph-actions"><button className="btn btn-primary"
                                onClick={() => { /* showToast('Settings saved successfully.','green') */ }}>Save changes</button></div>
                    </div>
                    <div className="grid g-6-6">
                        <div className="card">
                            <div className="ch">
                                <h3>Notifications</h3>
                            </div>
                            <div className="card-pad">
                                <div className="form-row"><label>Alert me when</label>
                                    <div
                                        style={{ display: 'flex', flexDirection: 'column', gap: '7px', marginTop: '4px', fontSize: '12.5px' }}>
                                        <label
                                            style={{ display: 'flex', gap: '8px', alignItems: 'center', textTransform: 'none', letterSpacing: '0', fontWeight: '500' }}><input
                                                type="checkbox" checked /> An order is blocked for credit</label>
                                        <label
                                            style={{ display: 'flex', gap: '8px', alignItems: 'center', textTransform: 'none', letterSpacing: '0', fontWeight: '500' }}><input
                                                type="checkbox" checked /> An order is dispatched or delivered</label>
                                        <label
                                            style={{ display: 'flex', gap: '8px', alignItems: 'center', textTransform: 'none', letterSpacing: '0', fontWeight: '500' }}><input
                                                type="checkbox" checked /> A credit request is approved/rejected</label>
                                        <label
                                            style={{ display: 'flex', gap: '8px', alignItems: 'center', textTransform: 'none', letterSpacing: '0', fontWeight: '500' }}><input
                                                type="checkbox" /> A visit is overdue</label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="card">
                            <div className="ch">
                                <h3>Order defaults</h3>
                            </div>
                            <div className="card-pad">
                                <div className="form-row"><label>Default payment terms</label><select>
                                        <option>Net 30</option>
                                        <option>Net 45</option>
                                    </select></div>
                                <div className="form-row"><label>Warn me if order exceeds credit by (%)</label><input
                                        type="number" value="90" /></div>
                            </div>
                        </div>
                    </div>
                </section>

            </main>
        </div>
    </div>

    

    </>
  );
}
