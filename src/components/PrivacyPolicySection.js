import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

const PrivacyPolicySection = () => {
    return (
        <div className="container simple-section">
            <div className="row align-items-center justify-content-center text-center">
                <div className="col-lg-12 py-5 custom-content-v3">
                    <h2>Privacy Policy</h2>
                    <div style={{ textAlign: 'justify' }}>
                        <h4>Introduction</h4>
                        <p>Welcome to Creative Logo Design ("we", "our", "us"). We are a UK-based design agency committed to protecting and respecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website <a href="http://www.creativelogodesign.co.uk">www.creativelogodesign.co.uk</a> (the "Site") and use our services. Please read this policy carefully to understand our views and practices regarding your personal data and how we will treat it.</p>

                        <h4>Information We Collect</h4>
                        <p>We may collect and process the following data about you:</p>
                        <ul>
                            <li>
                                <strong>Personal Information</strong>
                                <ul>
                                    <li>Contact Information: Name, email address, phone number, and postal address.</li>
                                    <li>Professional Information: Company name, job title, and industry.</li>
                                </ul>
                            </li>
                            <li>
                                <strong>Technical Information</strong>
                                <ul>
                                    <li>Usage Data: Information about how you use our Site, products, and services.</li>
                                    <li>Technical Data: Internet protocol (IP) address, browser type and version, time zone setting, browser plug-in types and versions, operating system and platform, and other technology on the devices you use to access this Site.</li>
                                </ul>
                            </li>
                            <li>
                                <strong>Marketing and Communications Data</strong>
                                <ul>
                                    <li>Preferences: Your preferences in receiving marketing from us and your communication preferences.</li>
                                </ul>
                            </li>
                        </ul>

                        <h4>How We Use Your Information</h4>
                        <p>We use the information we collect in the following ways:</p>
                        <ul>
                            <li><strong>To Provide Services:</strong> To deliver the design services you request and manage our relationship with you.</li>
                            <li><strong>To Improve Our Site:</strong> To administer and improve our Site, ensuring that content is presented in the most effective manner for you and your device.</li>
                            <li><strong>For Marketing Purposes:</strong> To provide you with information about goods and services we offer that are similar to those that you have already purchased or enquired about.</li>
                            <li><strong>For Customer Support:</strong> To notify you about changes to our service, provide customer support, and respond to your inquiries and requests.</li>
                        </ul>

                        <h4>Sharing Your Information</h4>
                        <p>We do not share your personal information with third parties except in the following circumstances:</p>
                        <ul>
                            <li><strong>Legal Requirements:</strong> We may disclose your information where we are legally required to do so in order to comply with applicable law, regulation, or governmental request.</li>
                            <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of all or a portion of our assets, your personal information may be transferred to the acquiring organization.</li>
                        </ul>

                        <h4>Security of Your Information</h4>
                        <p>We use administrative, technical, and physical security measures to protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that no method of transmission over the Internet, or method of electronic storage is 100% secure, and we cannot guarantee absolute security.</p>

                        <h4>Your Data Protection Rights</h4>
                        <p>Depending on your location, you may have the following rights with regard to your personal data:</p>
                        <ul>
                            <li><strong>Right to Access:</strong> You have the right to request copies of your personal data.</li>
                            <li><strong>Right to Rectification:</strong> You have the right to request that we correct any information you believe is inaccurate or complete information you believe is incomplete.</li>
                            <li><strong>Right to Erasure:</strong> You have the right to request that we erase your personal data, under certain conditions.</li>
                            <li><strong>Right to Restrict Processing:</strong> You have the right to request that we restrict the processing of your personal data, under certain conditions.</li>
                            <li><strong>Right to Object to Processing:</strong> You have the right to object to our processing of your personal data, under certain conditions.</li>
                            <li><strong>Right to Data Portability:</strong> You have the right to request that we transfer the data that we have collected to another organization, or directly to you, under certain conditions.</li>
                        </ul>
                        <p>If you make a request, we have one month to respond to you. If you would like to exercise any of these rights, please contact us at our provided contact information.</p>

                        <h4>Changes to This Privacy Policy</h4>
                        <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.</p>

                        <h4>Contact Us</h4>
                        <p>If you have any questions about this Privacy Policy, please contact us:</p>
                        <ul>
                            <li>Email: <a href="mailto:support@creativelogodesign.co.uk">support@creativelogodesign.co.uk</a></li>
                            <li>Phone: <a href="tel:+442045112054">+44 204 511 2054</a></li>
                            <li>Address: Sunleigh Rd, Wembley HA0 4LY, UK</li>
                        </ul>

                        <Link className='btn btn-primary' to='/logo-design-offer' style={{ backgroundColor: '#F14772', border: 'none' }}>Back to Homepage</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicySection;