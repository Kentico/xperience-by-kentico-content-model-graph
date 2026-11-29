namespace Kentico.Xperience.Labs.ContentModelGraph.Admin;

/// <summary>
/// What the Forms application needs to address a form: the form and, since Xperience 31.11.0, the workspace it
/// lives in, which is part of every Forms URL and decides whether the current user may open it.
/// </summary>
internal sealed record FormLocation(int FormId, int WorkspaceId);
