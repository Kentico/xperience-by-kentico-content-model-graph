namespace Kentico.Xperience.Labs.ContentModelGraph.Admin.Tests;

public class FormWorkspaceAccessTests
{
    [Test]
    public void All_OpensAnyWorkspace() => Assert.Multiple(() =>
    {
        Assert.That(FormWorkspaceAccess.All.CanOpenAny, Is.True);
        Assert.That(FormWorkspaceAccess.All.CanOpen(42), Is.True);
    });

    [Test]
    public void None_OpensNoWorkspace() => Assert.Multiple(() =>
    {
        Assert.That(FormWorkspaceAccess.None.CanOpenAny, Is.False);
        Assert.That(FormWorkspaceAccess.None.CanOpen(1), Is.False);
    });

    [Test]
    public void For_OpensOnlyTheGivenWorkspaces()
    {
        var access = FormWorkspaceAccess.For([3, 1]);

        Assert.Multiple(() =>
        {
            Assert.That(access.CanOpenAny, Is.True);
            Assert.That(access.CanOpen(1), Is.True);
            Assert.That(access.CanOpen(3), Is.True);
            Assert.That(access.CanOpen(2), Is.False);
            Assert.That(access.WorkspaceIds, Is.EqualTo(new[] { 1, 3 }));
        });
    }

    [Test]
    public void Equality_IgnoresOrderAndDuplicates() => Assert.Multiple(() =>
    {
        Assert.That(FormWorkspaceAccess.For([2, 1, 2]), Is.EqualTo(FormWorkspaceAccess.For([1, 2])));
        Assert.That(FormWorkspaceAccess.For([2, 1]).GetHashCode(), Is.EqualTo(FormWorkspaceAccess.For([1, 2]).GetHashCode()));
        Assert.That(FormWorkspaceAccess.For([]), Is.EqualTo(FormWorkspaceAccess.None));
        Assert.That(FormWorkspaceAccess.None, Is.Not.EqualTo(FormWorkspaceAccess.All));
    });

    [Test]
    public void ToString_NamesTheCacheVariant() => Assert.Multiple(() =>
    {
        Assert.That(FormWorkspaceAccess.All.ToString(), Is.EqualTo("all"));
        Assert.That(FormWorkspaceAccess.For([3, 1]).ToString(), Is.EqualTo("[1,3]"));
        Assert.That(FormWorkspaceAccess.None.ToString(), Is.EqualTo("[]"));
    });
}
