"use strict";

/**
 * GitHub Profile Explorer
 * Fetches a public GitHub user and renders their profile.
 * Behaviour is identical to the original app: type a username, hit search,
 * and the fetched data is displayed. Only the structure and UX were improved.
 */

const API_BASE = "https://api.github.com/users/";

// Cache DOM references once.
const form = document.getElementById("searchForm");
const input = document.getElementById("txtUser");
const button = document.getElementById("btnView");
const status = document.getElementById("statusMessage");
const result = document.getElementById("result");

/**
 * Escape user/content strings before injecting them into innerHTML.
 */
function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => {
        const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
        return map[char];
    });
}

/**
 * Format an ISO date into a readable, localized string.
 */
function formatDate(isoDate) {
    if (!isoDate) return "Unknown";
    return new Date(isoDate).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

/**
 * Normalize a website value into a valid, clickable URL.
 */
function normalizeUrl(url) {
    if (!url) return "";
    return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

/**
 * Show a status message below the search bar.
 */
function setStatus(message, isError = false) {
    status.textContent = message;
    status.classList.toggle("status--error", isError);
}

/**
 * Toggle the loading state of the search button.
 */
function setLoading(isLoading) {
    button.disabled = isLoading;
    button.querySelector(".btn__label").textContent = isLoading ? "Searching…" : "Search";
    if (isLoading) {
        result.innerHTML = `
            <div class="skeleton" aria-hidden="true">
                <div class="skeleton__avatar shimmer"></div>
                <div class="skeleton__lines">
                    <div class="skeleton__line shimmer skeleton__line--short"></div>
                    <div class="skeleton__line shimmer"></div>
                    <div class="skeleton__line shimmer"></div>
                </div>
            </div>`;
    }
}

/**
 * Build the profile card markup from the API response.
 */
function renderUser(user) {
    const website = normalizeUrl(user.blog);
    const login = escapeHtml(user.login);

    result.innerHTML = `
        <article class="card">
            <div class="profile">
                <img class="profile__avatar" src="${escapeHtml(user.avatar_url)}"
                    alt="Avatar of ${login}" width="88" height="88">
                <div class="profile__meta">
                    <h2 class="profile__name">${escapeHtml(user.name || user.login)}</h2>
                    <p class="profile__login">
                        <a href="${escapeHtml(user.html_url)}" target="_blank" rel="noopener noreferrer">@${login}</a>
                    </p>
                </div>
            </div>

            ${user.bio ? `<p class="bio">${escapeHtml(user.bio)}</p>` : ""}

            <div class="stats">
                <div class="stat">
                    <span class="stat__value">${user.followers}</span>
                    <span class="stat__label">Followers</span>
                </div>
                <div class="stat">
                    <span class="stat__value">${user.following}</span>
                    <span class="stat__label">Following</span>
                </div>
                <div class="stat">
                    <span class="stat__value">${user.public_repos}</span>
                    <span class="stat__label">Repositories</span>
                </div>
            </div>

            <div class="details">
                <div class="detail">
                    <span class="detail__label">Location</span>
                    <span class="detail__value ${user.location ? "" : "detail__value--muted"}">
                        ${user.location ? escapeHtml(user.location) : "Not provided"}
                    </span>
                </div>
                <div class="detail">
                    <span class="detail__label">Website</span>
                    <span class="detail__value ${website ? "" : "detail__value--muted"}">
                        ${website
                            ? `<a href="${escapeHtml(website)}" target="_blank" rel="noopener noreferrer">${escapeHtml(user.blog)}</a>`
                            : "Not provided"}
                    </span>
                </div>
                <div class="detail">
                    <span class="detail__label">Joined</span>
                    <span class="detail__value">${formatDate(user.created_at)}</span>
                </div>
                <div class="detail">
                    <span class="detail__label">Last active</span>
                    <span class="detail__value">${formatDate(user.updated_at)}</span>
                </div>
            </div>
        </article>`;
}

/**
 * Fetch a GitHub user and render the result.
 */
async function showMeData(username) {
    const cleanName = username.trim();

    // Validate before hitting the network.
    if (!cleanName) {
        setStatus("Please enter a GitHub username to search.", true);
        input.focus();
        return;
    }

    setLoading(true);
    setStatus(`Searching for “${cleanName}”…`);

    try {
        const response = await fetch(`${API_BASE}${encodeURIComponent(cleanName)}`);

        if (response.status === 404) {
            result.innerHTML = "";
            setStatus("That username doesn't exist. Please check the spelling and try again.", true);
            return;
        }

        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }

        const user = await response.json();
        renderUser(user);
        setStatus(`Showing results for @${user.login}.`);
    } catch (error) {
        result.innerHTML = "";
        setStatus("Something went wrong while fetching the profile. Check your connection and try again.", true);
        console.error("[v0] Failed to fetch GitHub user:", error);
    } finally {
        setLoading(false);
    }
}

// Register events from JS (no inline handlers).
form.addEventListener("submit", (event) => {
    event.preventDefault();
    showMeData(input.value);
});

// Quick-fill example usernames.
status.addEventListener("click", (event) => {
    const example = event.target.closest(".status__example");
    if (!example) return;
    input.value = example.dataset.example;
    showMeData(input.value);
});
