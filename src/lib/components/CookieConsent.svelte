<script lang="ts">
    // @ts-ignore
    import GdprBanner from '@beyonk/gdpr-cookie-consent-banner';

  import '@beyonk/gdpr-cookie-consent-banner/banner.css'; // Optional styling

  // Function to initialize analytics when consent is given
  function initAnalytics(event: CustomEvent) {
    if (event.detail.agreed) {
      // Add your analytics code here
      console.log('Analytics consented!');
    } else {
      console.log('Analytics not consented.');
    }
  }
</script>

<div class="gpdr font-display prose-headings:font-medium prose-p:font-display-it a:text-primary-600 prose-a:text-primary-600 hover:prose-a:text-primary-700">
    <GdprBanner
        cookieName="cluda_gpdr_consent"
        domain="cluda.ai"
        path="/"
        heading="Cluda - GDPR Notice"
        description="We use cookies to improve user experience. By clicking 'Accept All', you consent to our use of cookies and our <a href='/privacy-policy'>privacy policy</a>."
        showEditIcon={false}
        canRejectCookies={true}
        on:analytics={initAnalytics}
    />
</div>