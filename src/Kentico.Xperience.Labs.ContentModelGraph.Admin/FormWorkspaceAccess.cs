namespace Kentico.Xperience.Labs.ContentModelGraph.Admin;

/// <summary>
/// The workspaces whose forms the current user may open in the Forms application. Since Xperience 31.11.0
/// forms live in workspaces and Forms permissions are granted per workspace, as in the Content hub, so a
/// form link depends on the workspace of that form.
/// </summary>
/// <remarks>
/// A value type in all but name: two instances with the same workspaces are equal, and <see cref="ToString" />
/// is stable, because the content model graph cache key is built from it.
/// </remarks>
public sealed class FormWorkspaceAccess : IEquatable<FormWorkspaceAccess>
{
    private readonly int[] workspaceIds;

    private FormWorkspaceAccess(bool isUnrestricted, IEnumerable<int> workspaceIds)
    {
        IsUnrestricted = isUnrestricted;
        this.workspaceIds = isUnrestricted ? [] : [.. workspaceIds.Distinct().Order()];
    }

    /// <summary>Every form workspace - what an administrator gets.</summary>
    public static FormWorkspaceAccess All { get; } = new(true, []);

    /// <summary>No form workspace.</summary>
    public static FormWorkspaceAccess None { get; } = new(false, []);

    /// <summary>The forms of the given workspaces.</summary>
    public static FormWorkspaceAccess For(IEnumerable<int> workspaceIds) => new(false, workspaceIds);

    /// <summary>Whether every workspace is open, including ones created after this value.</summary>
    public bool IsUnrestricted { get; }

    /// <summary>The open workspaces, sorted; empty when <see cref="IsUnrestricted" />.</summary>
    public IReadOnlyList<int> WorkspaceIds => workspaceIds;

    /// <summary>Whether any form can be opened, so a graph can skip its form lookup when none can.</summary>
    public bool CanOpenAny => IsUnrestricted || workspaceIds.Length > 0;

    /// <summary>Whether the forms of the given workspace can be opened.</summary>
    public bool CanOpen(int workspaceId) => IsUnrestricted || Array.BinarySearch(workspaceIds, workspaceId) >= 0;

    public bool Equals(FormWorkspaceAccess? other) =>
        other is not null
        && IsUnrestricted == other.IsUnrestricted
        && workspaceIds.AsSpan().SequenceEqual(other.workspaceIds);

    public override bool Equals(object? obj) => Equals(obj as FormWorkspaceAccess);

    public override int GetHashCode()
    {
        var hash = new HashCode();
        hash.Add(IsUnrestricted);
        foreach (int workspaceId in workspaceIds)
        {
            hash.Add(workspaceId);
        }

        return hash.ToHashCode();
    }

    /// <summary>Part of the content model graph cache item name: <c>all</c>, or the workspace identifiers.</summary>
    public override string ToString() => IsUnrestricted ? "all" : $"[{string.Join(',', workspaceIds)}]";
}
