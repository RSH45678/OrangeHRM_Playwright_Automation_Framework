import { Page, Locator, expect } from '@playwright/test';
import * as CommonMethods from '../utilities/CommonMethods';

export class BuzzPage 
{
    readonly page: Page;
    readonly buzzMenu: Locator;
    readonly newsfeedHeader: Locator;
    readonly postInputBox: Locator;
    readonly feedList: Locator;
    readonly postButton: Locator;
    readonly feedPostItems: Locator;
    readonly firstPostCard: Locator;
    readonly firstPostLikeButton: Locator;
    readonly firstPostLikeCount: Locator;
    readonly firstPostCommentIcon: Locator;
    readonly firstPostCommentInput: Locator;
    readonly firstPostCommentCount: Locator;
    readonly firstPostMenuButton: Locator;
    readonly editPostOption: Locator;
    readonly editModal: Locator;
    readonly editPostTextarea: Locator;
    readonly editModalPostButton: Locator;
    readonly deletePostOption: Locator;
    readonly confirmDeleteButton: Locator;
    readonly mostRecentTab: Locator;
    readonly mostLikedTab: Locator;
    readonly mostCommentedTab: Locator;

    constructor(page: Page) 
    {
        this.page = page;
        this.buzzMenu = page.getByRole('link', { name: 'Buzz' });
        this.newsfeedHeader = page.locator('.orangehrm-buzz-newsfeed-title')
        this.postInputBox = page.getByPlaceholder("What's on your mind?");
        this.feedList = page.locator('.orangehrm-buzz-newsfeed-posts');
        this.postButton = page.getByRole('button', { name: 'Post', exact: true });
        this.feedPostItems = page.locator('.orangehrm-buzz-post-body-text');
        this.firstPostCard = page.locator('.orangehrm-buzz-newsfeed-posts .oxd-sheet').first();
        this.firstPostLikeButton = this.firstPostCard.locator('#heart-svg');
        this.firstPostLikeCount = this.firstPostCard.locator('.orangehrm-buzz-stats-row').getByText(/Like/i);
        this.firstPostCommentIcon = this.firstPostCard.locator('.oxd-icon.bi-chat-text-fill');
        this.firstPostCommentInput = this.firstPostCard.getByPlaceholder('Write your comment...');
        this.firstPostCommentCount = this.firstPostCard.locator('.orangehrm-buzz-stats-row').getByText(/Comment/i);
        this.firstPostMenuButton = this.firstPostCard.locator('.oxd-icon.bi-three-dots');
        this.editPostOption = page.getByText('Edit Post', { exact: true });
        this.editModal = page.locator('.oxd-dialog-sheet.orangehrm-dialog-modal');
        this.editPostTextarea = this.editModal.locator('textarea').first();
        this.editModalPostButton = this.editModal.getByRole('button', { name: ' Post ', exact: true });
        this.deletePostOption = page.getByRole('menu', { name: 'Delete Post' }).or(page.getByText('Delete Post', { exact: true }));
        this.confirmDeleteButton = page.getByRole('button', { name: /Yes, Delete/i });
        this.mostRecentTab = page.getByRole('button', { name: 'Most Recent Posts' });
        this.mostLikedTab = page.getByRole('button', { name: 'Most Liked Posts' });
        this.mostCommentedTab = page.getByRole('button', { name: 'Most Commented Posts' });
}   

    async openBuzzPage() 
    {
        if (!this.page.url().includes('/dashboard/index') && !this.page.url().includes('/buzz/')) 
        {
        await this.page.goto('/web/index.php/dashboard/index', { waitUntil: 'domcontentloaded' });
        }
        await CommonMethods.click(this.buzzMenu);
        await expect(this.page).toHaveURL(/\/buzz\/viewBuzz/);
    }

    async verifyBuzzNewsfeedLoaded() 
    {
        await expect(this.newsfeedHeader).toBeVisible({ timeout: 10000 });
        await expect(this.postInputBox).toBeVisible({ timeout: 10000 });
        await expect(this.feedList).toBeVisible({ timeout: 10000 });
    }

    async createPost(postText: string) 
    {
        await CommonMethods.enterText(this.postInputBox, postText, 'Buzz Post Input');
        await expect(this.postButton).toBeEnabled({ timeout: 10000 });

        const [response] = await Promise.all([
            this.page.waitForResponse((res) => res.url().includes('/buzz/') && res.request().method() === 'POST',{ timeout: 15000 }).catch(() => null),
            CommonMethods.click(this.postButton),
        ]);

        if (response && response.status() >= 400) 
        {
            throw new Error(`Buzz post failed with HTTP ${response.status()}`);
        }
        await CommonMethods.verifyToastMessage(this.page, 'Successfully').catch(() => {});
    }

    getFirstPost(): Locator 
    {
        return this.feedPostItems.first();
    }

    async getPostCount(): Promise<number> 
    {
        return await this.feedPostItems.count();
    }

    async submitEmptyPost(emptyText: string = '') 
    {
        await this.postInputBox.fill(emptyText);
        await CommonMethods.click(this.postButton);
    }

    async getLikeCountText(): Promise<string> 
    {
        return (await this.firstPostLikeCount.innerText()).trim();
    }

    async clickLikeButton() 
    {
        await CommonMethods.click(this.firstPostLikeButton);
    }

    async getCommentCountText(): Promise<string> 
    {
        return (await this.firstPostCommentCount.innerText()).trim();
    }

    async addComment(commentText: string) 
    {
        await CommonMethods.click(this.firstPostCommentIcon);
        await CommonMethods.enterText(this.firstPostCommentInput, commentText, 'Write your comment');
        await this.firstPostCommentInput.press('Enter');
    }
    async editFirstPost(updatedText: string) 
    {
        await CommonMethods.click(this.firstPostMenuButton);
        await CommonMethods.click(this.editPostOption);
        await this.editPostTextarea.fill(updatedText);
        await CommonMethods.click(this.editModalPostButton);
        await CommonMethods.verifyToastMessage(this.page, 'Successfully Updated');
    }

    async deleteFirstPost() 
    {
        await CommonMethods.click(this.firstPostMenuButton);
        await CommonMethods.click(this.deletePostOption);
        await this.confirmDeleteButton.waitFor({ state: 'visible', timeout: 10000 });
        await CommonMethods.click(this.confirmDeleteButton);
        await CommonMethods.verifyToastMessage(this.page, 'Successfully Deleted');
    }

    async clickMostRecentTab() 
    {
        await CommonMethods.click(this.mostRecentTab);
    }

    async clickMostLikedTab() 
    {
        await CommonMethods.click(this.mostLikedTab);
    }

    async clickMostCommentedTab() 
    {
        await CommonMethods.click(this.mostCommentedTab);
    }
}
