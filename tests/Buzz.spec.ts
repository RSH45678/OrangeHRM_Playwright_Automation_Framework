import { test,expect} from '../fixtures/MyFixtures';
import testData from '../test-data/OrangeHRMData.json';

test('TC_BUZ_001: Verify Buzz Newsfeed page loads successfully', async ({buzzpage,}) => {
    await buzzpage.openBuzzPage();
    await buzzpage.verifyBuzzNewsfeedLoaded();
});

test('TC_BUZ_002: Verify user can create a new text post on Buzz', async ({buzzpage,}) => {
    await buzzpage.openBuzzPage();
    await buzzpage.createPost(testData.buzz.postText);
    await expect(buzzpage.getFirstPost()).toContainText(testData.buzz.postText, {timeout: 10000,});
});

test('TC_BUZ_003: Verify user cannot submit an empty post', async ({buzzpage}) => {
        await buzzpage.openBuzzPage();
        const initialCount = await buzzpage.getPostCount();
        await buzzpage.submitEmptyPost(testData.buzz.emptyPostText);
        await expect(buzzpage.getFirstPost()).toBeVisible();
        const finalCount = await buzzpage.getPostCount();
        expect(finalCount).toBe(initialCount);
    });

test('TC_BUZ_004: Verify user can like and unlike a Buzz post', async ({buzzpage,}) => {
        await buzzpage.openBuzzPage();
        const beforeLike = await buzzpage.getLikeCountText();
        // Like
        await buzzpage.clickLikeButton();
        await expect(buzzpage.firstPostLikeCount).not.toHaveText(beforeLike);
        // Unlike
        await buzzpage.clickLikeButton();
        await expect(buzzpage.firstPostLikeCount).toHaveText(beforeLike);
    });

test('TC_BUZ_005: Verify user can add a comment to a Buzz post', async ({buzzpage}) => {
        await buzzpage.openBuzzPage();
        const beforeComment = await buzzpage.getCommentCountText();
        await buzzpage.addComment(testData.buzz.commentText);
        await expect(buzzpage.firstPostCommentCount).not.toHaveText(beforeComment);
        await expect(buzzpage.firstPostCard).toContainText(testData.buzz.commentText);
    });

test('TC_BUZ_006: Verify user can edit their own Buzz post', async ({buzzpage,}) => {
        await buzzpage.openBuzzPage();
        await buzzpage.editFirstPost(testData.buzz.editedPostText);
        await expect(buzzpage.getFirstPost()).toHaveText(testData.buzz.editedPostText, {timeout: 10000,});
});

test('TC_BUZ_007: Verify user can delete their own Buzz post', async ({buzzpage,}) => {
        await buzzpage.openBuzzPage();
        const deletedText = (await buzzpage.getFirstPost().innerText()).trim();
        await buzzpage.deleteFirstPost();
        await expect(buzzpage.getFirstPost()).not.toHaveText(deletedText, {timeout: 10000,});
});

test('TC_BUZ_008: Verify Buzz Newsfeed sorting filters work', async ({buzzpage,}) => {
        await buzzpage.openBuzzPage();
        //Most Recent Posts
        await buzzpage.clickMostRecentTab();
        await expect(buzzpage.getFirstPost()).toBeVisible({ timeout: 10000 });
        //Most Liked Posts
        await buzzpage.clickMostLikedTab();
        await expect(buzzpage.getFirstPost()).toBeVisible({ timeout: 10000 });
        //Most Commented Posts
        await buzzpage.clickMostCommentedTab();
        await expect(buzzpage.getFirstPost()).toBeVisible({ timeout: 10000 });
});
