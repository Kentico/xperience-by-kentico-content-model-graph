using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

namespace DancingGoat.AiDisclosure;

/// <summary>
/// Resolves the AI origin of the content item asset images placed in rich text.
/// </summary>
public interface IAiRichTextImageResolver
{
    /// <summary>
    /// Finds the content item asset images in the given rich text that are marked as AI generated or AI modified and
    /// returns their tags in the order they appear in the rich text, each with its AI origin.
    /// </summary>
    /// <param name="html">Rich text HTML.</param>
    /// <param name="cancellationToken">Cancellation instruction.</param>
    Task<IReadOnlyList<RichTextImageTag>> Resolve(string html, CancellationToken cancellationToken);
}
