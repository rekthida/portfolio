<script setup>
import { ref } from 'vue'
import { ArrowUpRight, Mail, MessageCircle, Send } from '@lucide/vue'
import SectionTitle from '../components/SectionTitle.vue'
import SocialLinks from '../components/SocialLinks.vue'

const form = ref({ name: '', email: '', subject: '', message: '' })
const statusMessage = ref('')

function submitMessage() {
  const subject = encodeURIComponent(form.value.subject || `Hello from ${form.value.name}`)
  const body = encodeURIComponent(
    `Hi Rek,\n\n${form.value.message}\n\nFrom: ${form.value.name}\nReply to: ${form.value.email}`,
  )

  window.location.href = `mailto:?subject=${subject}&body=${body}`
  statusMessage.value =
    "Your email app should open with your message. Add Rek's email address before sending."
}
</script>

<template>
  <section id="contact" class="section section--contact">
    <div class="container">
      <div class="contact-heading reveal">
        <div>
          <span class="eyebrow eyebrow--light">The next good thing starts here</span>
          <h2>Have something<br />in mind<span>?</span></h2>
        </div>
        <p>
          A project, an opportunity, or just a hello — I'd love to hear what you're working on.
          Let's make something meaningful.
        </p>
      </div>

      <div class="contact-grid">
        <div class="contact-details reveal">
          <span class="contact-label">Reach out, anytime</span>
          <a class="contact-email" href="mailto:?subject=Hello%20Rek%20Thida">
            <Mail :size="18" aria-hidden="true" /> Start an email <ArrowUpRight :size="17" />
          </a>
          <p class="contact-hint">Your email app will open; please add Rek's email address.</p>
          <div class="contact-rule"></div>
          <span class="contact-label">Or find me online</span>
          <SocialLinks />
          <div class="contact-aside">
            <MessageCircle :size="19" aria-hidden="true" />
            <p>Usually happy to chat about web development, collaboration, or a new idea.</p>
          </div>
        </div>

        <form class="contact-form reveal" @submit.prevent="submitMessage">
          <div class="form-row">
            <label>
              <span>Your name</span>
              <input v-model.trim="form.name" name="name" autocomplete="name" required placeholder="Jane Smith" />
            </label>
            <label>
              <span>Email address</span>
              <input
                v-model.trim="form.email"
                name="email"
                type="email"
                autocomplete="email"
                required
                placeholder="jane@example.com"
              />
            </label>
          </div>
          <label>
            <span>Subject</span>
            <input v-model.trim="form.subject" name="subject" required placeholder="What's on your mind?" />
          </label>
          <label>
            <span>Your message</span>
            <textarea
              v-model.trim="form.message"
              name="message"
              rows="4"
              required
              placeholder="Tell me a little about it..."
            ></textarea>
          </label>
          <button class="button button--light" type="submit">
            <Send :size="16" aria-hidden="true" /> Prepare email
          </button>
          <p v-if="statusMessage" class="form-status" role="status">{{ statusMessage }}</p>
          <p v-else class="form-note">Opens your email app with the message ready to send.</p>
        </form>
      </div>
    </div>
  </section>
</template>
