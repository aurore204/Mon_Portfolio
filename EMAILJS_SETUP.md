# Configuration EmailJS pour le formulaire de contact

## Étapes pour configurer EmailJS

### 1. Créer un compte sur EmailJS
- Allez sur https://www.emailjs.com/
- Créez un compte gratuit (200 emails/mois gratuits)

### 2. Créer un service email
- Dans le dashboard, allez dans "Email Services"
- Cliquez sur "Add New Service"
- Choisissez votre fournisseur d'email (Gmail, Outlook, etc.)
- Connectez votre compte email : **aurorenjimegne@gmail.com**
- Notez le **Service ID** (ex: service_xxxxx)

### 3. Créer un template d'email
- Allez dans "Email Templates"
- Cliquez sur "Create New Template"
- **IMPORTANT** : Dans "To Email", entrez votre adresse email : **aurorenjimegne@gmail.com**
- Utilisez ce template :

**Subject:** Nouveau message depuis votre portfolio

**Content:**
```
Bonjour,

Vous avez reçu un nouveau message depuis votre portfolio :

Nom: {{from_name}}
Email: {{from_email}}

Message:
{{message}}

---
Ce message a été envoyé depuis le formulaire de contact de votre portfolio.
```

- Notez le **Template ID** (ex: template_xxxxx)
- **IMPORTANT** : Assurez-vous que "To Email" est bien configuré avec **aurorenjimegne@gmail.com**

### 4. Obtenir votre Public Key
- Allez dans "Account" > "General"
- Copiez votre **Public Key** (ex: xxxxx)

### 5. Mettre à jour le code
Dans le fichier `src/components/Contacts.jsx`, remplacez :
- `YOUR_SERVICE_ID` par votre Service ID
- `YOUR_TEMPLATE_ID` par votre Template ID
- `YOUR_PUBLIC_KEY` par votre Public Key

### 6. Installer le package
```bash
npm install @emailjs/browser
```

## Alternative : Utiliser mailto (plus simple mais moins professionnel)

Si vous préférez une solution plus simple sans configuration, vous pouvez utiliser un lien mailto direct.
