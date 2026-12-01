
        function formatName(name) {
            return name
                .trim()
                .toLowerCase()
                .split(/\s+/)
                .map(word =>
                    word.charAt(0).toUpperCase() +
                    word.slice(1)
                )
                .join(" ");
        }
        function showName() {
            let name = document.getElementById("name").value;
            let result = formatName(name);
            document.getElementById("nameResult").innerText =
                `Formatted Name: ${result}`;
        }
        function createSlug(text) {
            return text
                .trim()
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-+|-+$/g, "");
        }
        function showSlug() {
            let text = document.getElementById("slug").value;
            let result = createSlug(text);
            document.getElementById("slugResult").innerText =
                `Generated Slug: ${result}`;
        }
        function truncateText(text, maxLength = 20) {

            if (text.length <= maxLength) {
                return text;
            }
            return text.slice(0, maxLength) + "...";
        }
        function showTruncate() {
            let text = document.getElementById("text").value;
            let result = truncateText(text, 20);
            document.getElementById("textResult").innerText =
                `Truncated Text: ${result}`;
        }
        function maskEmail(email) {
            let parts = email.trim().split("@");
            if (parts.length !== 2 ||
                !parts[0] ||
                !parts[1]) {
                return "Invalid email address";
            }
            let username = parts[0];
            let domain = parts[1];

            if (username.length <= 1) {
                return `*@${domain}`;
            }

            let maskedUsername =
                username.charAt(0) +
                "*".repeat(username.length - 1);

            return `${maskedUsername}@${domain}`;
        }

        function showEmail() {

            let email = document.getElementById("email").value;

            let result = maskEmail(email);

            document.getElementById("emailResult").innerText =
                `Masked Email: ${result}`;
        }